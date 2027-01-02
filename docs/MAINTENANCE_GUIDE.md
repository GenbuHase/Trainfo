# Trainfo メンテナンス手順書

本ドキュメントは AIアシスタントを介さず開発者自身の手で Trainfo の日常保守・ダイヤ改正対応・データ修正・新規路線追加を行うための実践手順書です。

Trainfo のバックエンドデータ生成基盤は、宣言的な設定ファイル（`config.cjs` 等）と定型 CLI スクリプト群で構成されており、決まったコマンドを実行するだけでデータの整合性を保てるよう設計されています。

---

## 1. システム構成とデータパイプラインの全体像

### 1.1 パイプラインの流れ

```mermaid
flowchart TD
    A["Yahoo! 路線情報\n(Web)"] -->|"1. スクレイピング\nrunYahooImporter.cjs"| B["ローカルキャッシュ\nscripts/cache/yahoo/<lineId>/"]
    B -->|"2. ダイヤ合成 & 列車番号自動注入\nYahooTimetableBuilder.cjs"| C["路線別ダイヤデータ\nsrc/data/lines/<lineId>/globalTimetable.json"]
    D["駅・種別定義\nstations.ts / trainTypes.ts"] --> C
    E["直通・併結設定\nconnectionsConfig.cjs / coupleAllExpress.cjs"] -->|"3. 直通リンク & 併結処理\nrunThroughLinker.cjs"| C
    C -->|"4. 駅発車標の一括再集約\nrebuildAllStationTimetables.cjs"| F["駅別時刻表データ\nsrc/data/lines/<lineId>/stationTimetables.json"]
```

### 1.2 主要ディレクトリ・ファイル一覧

| パス | 役割 | 手動編集の頻度 |
| :--- | :--- | :---: |
| `src/data/lines/<lineId>/stations.ts` | 路線内の駅一覧・座標・停車種別（`stoppingTypes`）の定義 | 中（新設・停車種別変更時） |
| `src/data/lines/<lineId>/trainTypes.ts` | 列車種別（各駅停車、快速、特急等）の名称・カラー定義 | 低 |
| `src/data/lines/<lineId>/trackGeometry.json` | 駅間の線路形状（座標配列）JSONデータ（初期バンドル分離・遅延ロード対象） | 低 |
| `src/data/lines/<lineId>/globalTimetable.json` | 全列車の運行ダイヤ・列車番号・直通先データ | 中（個別便の手動補正時） |
| `src/data/lines/<lineId>/stationTimetables.json` | 各駅の時刻表モーダル表示用データ（`globalTimetable.json` から自動生成） | 編集不要（自動生成） |
| `scripts/lines/<lineId>/config.cjs` | Yahoo! スクレイパー用の駅ID・方面グループID・所要時間設定 | 中（路線追加・ダイヤ更新時） |
| `scripts/common/throughLinker/connectionsConfig.cjs` | 路線間の直通運転ペア定義ファイル（全609接続ペア） | 中（直通路線追加時） |
| `scripts/common/throughLinker/coupleAllExpress.cjs` | 複数編成の併結・分割運転（新幹線・中央線・踊り子・東武・小田急等）リンカー | 低（併結系統追加時） |
| `src/data/linesRegistry.ts` | 全514路線の登録リスト・事業者順（`OPERATOR_DISPLAY_ORDER`）・7エリア分類（`LINE_AREA_MAP`）・乗換駅検索 | 中（路線追加時） |
| `src/data/timetableLoader.ts` | 走行ダイヤ（`compact-timetables/`）・駅別時刻表JSON（LRU上限12路線）・軌道ジオメトリJSONのオンデマンド遅延読み込みと未使用路線の解放（Node.js `tsx` 実行時は `fs/promises` へフォールバック） | 編集不要（自動検出） |
| `src/utils/compactTimetable.ts` | 停車駅タプル・路線単位 `Int32Array` プール（`StopPool`）への変換と共通アクセサ | 低 |
| `viteCompactTimetablePlugin.ts` | 元 `globalTimetable.json` を無変更のまま、平日/土休日分割・`stops` タプル化・秒数整数化して配信/ビルド出力する Vite プラグイン | 低 |
| `scripts/honshu/` | 本州全域展開で構築した自動化パイプライン群（OSM取得・軌道生成・Yahoo設定生成・後処理・レジストリ登録・Wave別ランナー） | 低（大量追加・再構築時） |
| `src/utils/timeUtils.ts` | 鉄道運行日基準（04:00起点）の時刻変換・現在時刻解決共通ユーティリティ | 低 |

---

## 2. クイックリファレンス

ターミナル（PowerShell / Bash）でプロジェクトルートから実行できる主要コマンドです。

### 2.1 開発・ビルドコマンド

| 目的 | コマンド |
| :--- | :--- |
| 開発サーバーの起動（ローカル確認） | `npm run dev` |
| 型チェックと本番ビルド検証 | `npm run build` |
| コード静的解析（Linter） | `npm run lint` |

### 2.2 ダイヤ更新・同期コマンド

| 目的 | コマンド |
| :--- | :--- |
| 直通リンクの更新と全駅時刻表の再集約（最も頻繁に使用） | `node scripts/runThroughLinker.cjs` |
| 単一路線のダイヤ取得・再生成（キャッシュ優先） | `node scripts/runYahooImporter.cjs --line <lineId>` |
| 単一路線の最新ダイヤ再取得（ダイヤ改正時・キャッシュ無視） | `node scripts/runYahooImporter.cjs --line <lineId> --fresh` |
| 全路線の公式列車番号を一括補完・同期 | `node scripts/enrich_train_numbers.cjs all` |
| キャッシュから全路線のダイヤを一括再構築 | `node scripts/rebuildAllTimetablesFromCache.cjs` |

### 2.3 品質監査コマンド

| 目的 | コマンド | 合格基準 |
| :--- | :--- | :--- |
| 全路線の公式列車番号反映率チェック | `node scripts/audit_all_lines_status.cjs` | 全路線（TX除く）が 100% |
| 駅座標と線路端点の吸着（ズレ）監査 | `npm run audit:stations` | 全駅の線路乖離が `0.0m` |
| 線路ジオメトリのトゲ・大ジャンプ監査 | `npm run audit:paths` | 異常な長距離ジャンプ・逆走がないこと |
| 併結列車・直通リンクの整合性監査 | `npm run audit:couplings` | エラー `0件` |

---

## 3. 日常メンテナンス手順

### ケース1: 特定の列車の列車番号・行先・愛称・時刻を手動で直す

特定の列車（臨時列車や一部便の行先表記など）をピンポイントで修正したい場合は、JSONファイルを直接編集するのが最も確実です。

1. `src/data/lines/<lineId>/globalTimetable.json` をエディタで開きます。
2. 発車時刻や `tripId`、`trainNumber` で検索し、以下のプロパティを修正して保存します。
   ```json
   {
     "tripId": "WD_INB_Y-22_1829_77815",
     "lineId": "tokyo_metro_yurakucho",
     "trainId": "77815",
     "trainNumber": "B1853M",        // 表示される公式列車番号
     "trainType": "strain",          // 種別ID (trainTypes.ts で定義されたもの)
     "trainName": "S-TRAIN 103号",   // 特急名・列車愛称（任意）
     "direction": "inbound",
     "originStationId": "Y-22",
     "destinationStationId": "Y-06",
     "customOrigin": "豊洲",          // 他線始発の場合の表示始発駅名（任意）
     "customDestination": "小手指",   // 他線直通の場合の表示行先駅名（任意）
     "cars": 10,                     // 編成両数
     "isHoliday": false,             // false: 平日, true: 土休日
     "stops": [ ... ]                // 各駅の着発時刻・通過フラグ
   }
   ```
   > [!IMPORTANT]
   > `stationTimetables.json`（駅別時刻表）は自動生成ファイルのため、直接編集しないでください。
3. 駅時刻表と直通先への反映コマンドを実行します。
   ```bash
   node scripts/runThroughLinker.cjs
   ```
   このコマンドを実行すると、`globalTimetable.json` の変更内容が直通先路線および `stationTimetables.json` に自動で同期・反映されます。

---

### ケース2: ダイヤ改正時に既存路線の時刻表を最新化する

毎年春のダイヤ改正などで特定の路線のダイヤを最新の Yahoo! 路線情報から取り直す場合は、以下の手順で進めます。

1. `--fresh` オプションを付けて再スクレイピングを実行します。
   ```bash
   node scripts/runYahooImporter.cjs --line <lineId> --fresh
   ```
   `--fresh` を付けることで、`scripts/cache/yahoo/<lineId>/` 内の古いキャッシュを上書きし、Webから最新の駅時刻表と列車詳細を再取得します。取得完了後、自動的に `YahooTimetableBuilder.cjs` が動き、駅キャッシュ内の `vendorTrainId` から公式列車番号も自動で100%注入されます。
2. 直通リンクと駅時刻表を再構築します。
   ```bash
   node scripts/runThroughLinker.cjs
   ```
3. 列車番号の反映率を確認します。
   ```bash
   node scripts/audit_all_lines_status.cjs
   ```

---

### ケース3: 列車番号が外れた・反映されていない便を修復する

一部路線で列車番号が5桁〜6桁の内部ID（YahooID）に戻ってしまった場合は、以下の手順で修復できます。

1. 全路線汎用エンリッチスクリプトを実行します。
   ```bash
   node scripts/enrich_train_numbers.cjs all
   ```
   特定の1路線のみ修復したい場合は `node scripts/enrich_train_numbers.cjs <lineId>` を実行します。このスクリプトは `scripts/cache/yahoo/<lineId>/stations/` 内の全駅発車標から公式列車番号（`vendorTrainId`）を抽出し、`trainId` 突合および発車時刻突合によって `globalTimetable.json` と `stationTimetables.json` を一括更新します。
2. S-TRAIN などの特殊貫通列車を再統合する場合は、有楽町線・副都心線・西武線関連時のみ以下を実行します。
   ```bash
   npx tsx scripts/integrate_strain.cjs
   ```
3. 直通リンカーを実行して監査します。
   ```bash
   node scripts/runThroughLinker.cjs
   node scripts/audit_all_lines_status.cjs
   ```

---

### ケース4: 路線間の直通運転を新しく繋ぐ・調整する

路線Aと路線Bの境界駅での直通運転（列車追尾の継続と最終行先の共有）は、すべて `scripts/common/throughLinker/connectionsConfig.cjs` で一元管理しています。

1. `connectionsConfig.cjs` を開き、`connections` 配列に直通ペアオブジェクトを追加します。
   ```javascript
   {
     name: '埼京線 -> 川越線 (下り)',
     lineA: 'jr_saikyo',        // 先行路線ID
     lineB: 'jr_kawagoe',       // 後続路線ID
     stationA: 'JA-26',         // 先行路線の境界駅ID（大宮）
     stationB: 'JA-26',         // 後続路線の境界駅ID（大宮）
     dirA: 'outbound',          // 先行路線の進行方向 ('outbound' | 'inbound')
     dirB: 'outbound',          // 後続路線の進行方向 ('outbound' | 'inbound')
     maxTimeDiff: 600,          // 境界駅での最大許容停車秒数（例: 600秒 = 10分）
   },
   ```
   上り・下りの双方向で直通する場合は、逆方向の定義もペアで追加します。
2. 直通リンカーを実行します。
   ```bash
   node scripts/runThroughLinker.cjs
   ```
   これにより、境界駅での `trainId` 一致・列車番号一致・発着時刻一致から直通ペアが自動特定され、`throughTripId` / `prevTripId` の付与と最終行先（`customDestination`）の伝播が行われます。

---

### ケース5: 通過駅の設定ミスを直す

Yahoo! 路線情報の列車詳細には停車駅しか載っておらず、通過駅は載っていません。Trainfo では `src/data/lines/<lineId>/stations.ts` の `stoppingTypes` 定義をもとに、停車駅の間にある駅を通過駅（`isPassing: true`）として自動補間しています。各駅停車が通過してしまったり快速が全駅止まったりする場合は、以下の手順で修正します。

1. `src/data/lines/<lineId>/stations.ts` を確認し、各駅の `stoppingTypes` 配列にその駅へ停車する種別IDが含まれているか修正します。
   ```typescript
   {
     id: 'JA-19',
     name: '北赤羽',
     // ...
     stoppingTypes: ['local'], // 'rapid'(快速) や 'commuter'(通勤快速) は通過するため含めない
   }
   ```
2. Webから再スクレイピングする必要はなく、ローカルキャッシュからダイヤを再生成します。
   ```bash
   node scripts/runYahooImporter.cjs --line <lineId>
   node scripts/runThroughLinker.cjs
   ```

---

### ケース6: 臨時列車や増発便を追加する

目的に応じて以下の3つの方法から選択します。

#### パターンA: 特定の列車を手動で1〜数本追加する

既存の似た列車（同じ種別・同じ走行区間のトリップ）をコピーして時刻を書き換えます。

1. `src/data/lines/<lineId>/globalTimetable.json` を開き、同じ方向・同じ停車パターンのトリップを1つコピーして配列末尾（または該当時刻の位置）に貼り付けます。
   ```json
   {
     "tripId": "HD_OUT_JC-05_0830_9081M", // 重複しない一意のIDに変更
     "lineId": "jr_chuo",
     "trainId": "9081M",                  // 直通させる場合は接続先と同じ trainId にする
     "trainNumber": "9081M",              // 表示する列車番号
     "trainType": "limitedExp",           // 種別ID
     "trainName": "臨時あずさ81号",        // 列車愛称（任意）
     "direction": "outbound",             // 'outbound'(下り) | 'inbound'(上り)
     "originStationId": "JC-05",
     "destinationStationId": "JC-24",
     "customOrigin": "新宿",
     "customDestination": "松本",
     "cars": 9,
     "isHoliday": true,                   // false: 平日ダイヤ, true: 土休日ダイヤ
     "stops": [
       {
         "stationId": "JC-05",
         "arrivalTime": "08:30:00",
         "departureTime": "08:30:00",
         "isPassing": false
       },
       {
         "stationId": "JC-06",
         "arrivalTime": "08:32:10",
         "departureTime": "08:32:10",
         "isPassing": true                // 通過駅も省略せず順番通りにすべて含める
       }
       // ... 終着駅まで順番に記述
     ]
   }
   ```
   > [!IMPORTANT]
   > ダイヤ手動追加時は次の3点を守ってください。1. `tripId` は必ず他の便と重複しない一意の値にします（重複すると画面上で列車が重複・点滅します）。2. `stops` には通過駅（`isPassing: true`）もすべて順番通りに含めます（途中駅を省くと駅間でワープまたは停止するため、既存の同種別トリップの `stops` をコピーして時刻をずらすのが確実です）。3. 時刻は `"HH:MM:SS"` 形式とし、深夜0時〜3時台の列車も `"24:15:00"` ではなく `"00:15:00"` と記述します。

2. ファイルを保存したら、以下のコマンドを実行して駅時刻表と直通リンクに反映します。
   ```bash
   node scripts/runThroughLinker.cjs
   ```
   追加した列車の停車駅発車時刻が全駅の `stationTimetables.json` に挿入・時刻順ソートされ、他路線との直通設定も自動でリンクされます。

#### パターンB: キャッシュ再生成時にも消えない増発スクリプトとして登録する

パターンAで `globalTimetable.json` を直接編集した場合、将来 `rebuildAllTimetablesFromCache.cjs` 等でキャッシュから全路線を白紙再生成すると手動追加した便が上書きされて消えることがあります。恒久的に残したい特別列車（夜行特急アルプスや S-TRAIN など）は、スクリプト化します。

1. `scripts/extendAlpsTimetable.cjs` や `scripts/integrate_strain.cjs` を参考に、対象路線の `globalTimetable.json` を読み込んでトリップを追加（既存があれば上書き）するスクリプトを作成します。
2. `scripts/runThroughLinker.cjs` の冒頭（Step 1）にその関数の呼び出しを1行追加します。これにより、キャッシュから再生成しても `runThroughLinker.cjs` を実行するだけで増発便が自動注入されます。

#### パターンC: Yahoo! 路線情報から取得する列車本数や区間を増やす

途中駅始発・終着の区間列車が漏れていた場合や、路線を延伸してダイヤを増やす場合の手順です。

1. 区間延伸時は `src/data/lines/<lineId>/stations.ts` と `trackGeometry.json` に駅・軌道を追記します。
2. `scripts/lines/<lineId>/config.cjs` の `stations` 配列に駅を追加します。途中駅始発の列車を漏れなく拾うには、その始発駅の `yahooStationId` と `outGroupId` / `inGroupId` が `config.cjs` に登録されている必要があります。
3. インポーターと直通リンカーを実行します。
   ```bash
   node scripts/runYahooImporter.cjs --line <lineId>
   node scripts/runThroughLinker.cjs
   ```
   追加した駅の発車標から新規列車（`trainId`）が自動検出され、詳細時刻の取り込みと公式列車番号の埋め込みが行われる仕組みです。

---

## 4. 新規路線を手動で追加する手順

新しい路線（例: `my_new_line`）を一から手動で追加する際の手順です。より詳細な背景仕様は [docs/ROUTE_EXPANSION_PLAYBOOK.md](./ROUTE_EXPANSION_PLAYBOOK.md) も参照してください。

### Step 1: 路線IDとラインカラーの決定

- [docs/LINE_COLORS_GUIDELINES.md](./LINE_COLORS_GUIDELINES.md) に従い、一意の `lineId`（スネークケース）と公式ラインカラー（HEX値）を決定します。
- 物理的に分断されている路線（信越本線や大糸線など）は、必ず区間名を含めたID・名称（例: `jr_shinetsu_takasaki_yokokawa` / `JR信越本線（高崎～横川）`）にします。

### Step 2: 路線データフォルダの作成

既存の近い路線のフォルダ（`src/data/lines/<lineId>/`）をコピーし、以下の4ファイルを作成します。

1. `stations.ts` に駅一覧（`id`, `name`, `lat`, `lng`, `number`, `stoppingTypes`）を定義します。
2. `trainTypes.ts` に種別一覧（`key`, `name`, `shortName`, `color`, `bgColor`, `borderColor`, `textColor`）を定義します。
3. `trackGeometry.json` に駅間の軌道座標配列を定義し（`index.ts` では `trackSegments: []` で初期化し `timetableLoader.ts` がオンデマンドで読み込みます）、作成後 `npm run audit:stations` を実行して駅の座標と軌道端点のズレが `0.0m` であることを確認します。
4. `index.ts` に `LineDefinition` オブジェクトをエクスポートします。

### Step 3: スクレイパー設定の作成

1. ブラウザで [Yahoo! 路線情報の時刻表ページ](https://transit.yahoo.co.jp/timetable/) を開きます。
2. 各駅の時刻表URL（例: `https://transit.yahoo.co.jp/timetable/22559/1061?kind=1`）から、`22559` を `yahooStationId`、`1061` を下り（または上り）のグループID（`outGroupId` / `inGroupId`）として確認します。
3. `scripts/lines/<lineId>/config.cjs` に駅配列、種別マッピング（`trainTypeMap`）、駅間標準所要秒数（`baseSectionSeconds`）を記述します。

### Step 4: インポーターの実行

```bash
node scripts/runYahooImporter.cjs --line <lineId>
```

これにより `src/data/lines/<lineId>/globalTimetable.json` と `stationTimetables.json` が生成され、公式列車番号も自動注入されます。

### Step 5: フロントエンドへの登録

1. `src/types/index.ts` の `LineId` ユニオン型に `| '<lineId>'` を追加します。
2. `src/data/linesRegistry.ts` に作成した `index.ts` から路線定義をインポートし、`LINES_REGISTRY` の該当地域・系統グループの適切な位置へ挿入します。あわせて `LINE_AREA_MAP`（エリア別タブ分類: `'kanto' | 'koshinetsu' | 'tohoku' | 'hokuriku' | 'tokai' | 'kansai' | 'chugoku'`）に追加し、新規事業者の場合は `OPERATOR_DISPLAY_ORDER` と `AREA_OPERATOR_ORDER[area]` の双方において、末尾への機械的追記ではなく地理的・系統的に適切な位置（会社別とエリア別の順序が一致する位置）へ挿入します（詳細は [docs/ROUTE_EXPANSION_PLAYBOOK.md](ROUTE_EXPANSION_PLAYBOOK.md) 第37条を参照）。
   > [!NOTE]
   > `src/data/timetableLoader.ts` は Vite の `import.meta.glob('./lines/*/{globalTimetable,stationTimetables,trackGeometry}.json', { query: '?url', import: 'default' })`（※実際は各ファイル別の3辞書で定義。Node.js `tsx` 環境では `fs/promises` フォールバック）によって `src/data/lines/<lineId>/` 配下の JSON を自動検出するため、手動でのローダー追記は不要です。

### Step 6: 直通設定・監査・ビルド確認

1. 他路線と直通する場合は `scripts/common/throughLinker/connectionsConfig.cjs` に接続ペアを追記し、`node scripts/runThroughLinker.cjs` を実行します。
2. 監査とビルドを実行して完了です。
   ```bash
   node scripts/audit_all_lines_status.cjs
   npm run audit:stations
   npm run audit:paths
   npm run build
   ```

---

### 4.1 `scripts/honshu/` 自動化パイプライン群と運用ルール

本州全域（全514路線）の構築で整備した自動化スクリプト群は `scripts/honshu/` に集約されています。

| スクリプト | 役割 |
| :--- | :--- |
| `osmFetcher.cjs` / `geometryBuilder.cjs` | OSM Overpass API からの線路取得・`strictLineGraph` / `wayFilter` 厳格化・単線化・`trackGeometry.json` 生成 |
| `waveRunner.cjs` / `yahooAutoConfig.cjs` | 路線スペック定義（`specs_wave*.cjs`）から Yahoo! 設定・軌道・時刻表・メタデータを一括構築 |
| `run_wave0.cjs` 〜 `run_wave7_cables.cjs` | Wave別（北陸・東海・名鉄・近畿・大手私鉄5社・中国・ケーブルカー）の一括実行ランナー（`--only=line1,line2` 対応） |
| `fixAllSpikes.cjs` | 軌道ポリラインの鋭角往復トゲ検出・除去（`KNOWN_SWITCHBACKS` を保護） |
| `cleanBranchTimetable.cjs` / `buildCircularTimetable.cjs` | 分岐路線の誤通過駅除去、環状線1周トリップ正規化 |
| `syncStoppingTypesFromTimetable.cjs` | 時刻表実データに基づく `stoppingTypes` 同期 |
| `enrichStationMetadata.cjs` / `enrichOfficialStationNumbers.cjs` | 駅読み・英語名・住所補完、公式駅ナンバリングの一括反映 |
| `registerAllHonshuLines.cjs` / `honshuConnections.cjs` | `linesRegistry.ts`・`types/index.ts` への第37条整列登録、直通接続ペア追加 |

> [!WARNING]
> `syncStoppingTypesFromTimetable.cjs` や `fixAllSpikes.cjs` などの後処理スクリプトを実行する際は、意図しない既存路線の書き換えを防ぐため、**必ず対象 `lineId` を引数で明示指定**してください（引数なしの一括実行は既存路線の `stations.ts` / `trackGeometry.json` へ波及する場合があります）。

---

## 5. トラブルシューティング

### Q1. `globalTimetable.json` を修正したのに駅の時刻表モーダルに反映されません

- 原因: 駅時刻表モーダルは `stationTimetables.json` を参照しているためです。
- 対処法: `node scripts/runThroughLinker.cjs`（または駅時刻表のみ再集約する `node scripts/rebuildAllStationTimetables.cjs`）を実行してください。`globalTimetable.json` から全駅の `stationTimetables.json` が再生成されます。

### Q2. Yahoo! 上の駅名に「(東京都)」「(埼玉県)」などが付いていて駅解決に失敗します

- 原因: Yahoo! 路線情報の駅名表記と、`stations.ts` の駅名（`name`）が一致していないためです。
- 対処法: `scripts/lines/<lineId>/config.cjs` の `stationNameAliases` に変換定義を追加してください（都道府県括弧はビルダー側で自動除去されますが、表記揺れがある場合はエイリアスで解決できます）。
  ```javascript
  stationNameAliases: {
    '海老名(相鉄・小田急)': '海老名',
  },
  ```

### Q3. 一部の有料座席指定列車や臨時列車だけ列車番号が5桁〜6桁の数字のままになります

- 原因: Yahoo! の駅発車標データにおいて、ごく一部の特殊列車のみ `vendorTrainId` が空欄（未提供）になっているケースがあります（例: 有楽町線の S-TRAIN など）。
- 対処法: [駅探（Ekitan）](https://ekitan.com/) 等で該当列車の公式列車番号を確認し、`globalTimetable.json` の `trainNumber` を手動で書き換えるか、生成スクリプト（`scripts/integrate_strain.cjs` 等）の辞書に `trainNo` を登録してください。

### Q4. 全体を一括でクリーンな状態にリセット・再構築したい場合はどうすればよいですか

- 対処法: 以下の再構築スクリプトを実行してください。キャッシュからの全路線ダイヤ生成・列車番号補完・特急延伸補完・S-TRAIN統合・直通リンク・駅時刻表再集約までが正しい順序で一括実行されます。
  ```bash
  node scripts/rebuildAllTimetablesFromCache.cjs
  ```
