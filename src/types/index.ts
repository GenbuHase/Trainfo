// Trainfo 共通型定義ファイル

export type LineId =
  | 'tobu_tojo'
  | 'tobu_ogose'
  | 'jr_saikyo'
  | 'jr_kawagoe'
  | 'rinkai'
  | 'jr_hachiko'
  | 'jr_itsukaichi'
  | 'jr_musashino'
  | 'tsukuba_express'
  | 'jr_chuo'
  | 'jr_chuo_main'
  | 'jr_shinonoi'
  | 'jr_oito_east'
  | 'jr_oito_west'
  | 'tokyo_metro_yurakucho'
  | 'tokyo_metro_fukutoshin'
  | 'tokyo_metro_hibiya'
  | 'tokyo_metro_marunouchi'
  | 'tokyo_metro_hanzomon'
  | 'tokyo_metro_ginza'
  | 'tokyo_metro_namboku'
  | 'tokyo_metro_tozai'
  | 'seibu_ikebukuro'
  | 'seibu_yurakucho'
  | 'jr_ome'
  | 'chichibu'
  | 'odakyu_odawara'
  | 'odakyu_enoshima'
  | 'odakyu_tama'
  | 'tokyu_toyoko'
  | 'minatomirai'
  | 'tokyu_shin_yokohama'
  | 'sotetsu_shin_yokohama'
  | 'sotetsu_main'
  | 'sotetsu_izumino'
  | 'jr_sotetsu_jr_direct'
  | 'tokyo_metro_chiyoda'
  | 'jr_joban_local'
  | 'jr_joban_rapid'
  | 'jr_joban_toride_iwaki'
  | 'jr_joban_iwaki_sendai'
  | 'jr_tohoku_shinkansen'
  | 'jr_joetsu_shinkansen'
  | 'jr_tokaido'
  | 'jr_takasaki'
  | 'jr_utsunomiya'
  | 'jr_ueno_tokyo'
  | 'jr_shonan_shinjuku'
  | 'jr_yokosuka'
  | 'jr_sobu_rapid'
  | 'jr_ito'
  | 'jr_ryomo'
  | 'jr_joetsu'
  | 'jr_shinetsu_naoetsu_niigata'
  | 'jr_shinetsu_takasaki_yokokawa'
  | 'jr_hakushin'
  | 'jr_uetsu_main'
  | 'jr_tadami'
  | 'jr_banetsu_west'
  | 'jr_banetsu_east'
  | 'echigo_tokimeki_myoko_haneuma'
  | 'shinano_kita_shinano'
  | 'echigo_tokimeki_nihonkai_hisui'
  | 'hokuhoku'
  | 'jr_hokuriku_shinkansen'
  | 'tobu_skytree'
  | 'tobu_isesaki'
  | 'tobu_kameido'
  | 'tobu_daishi'
  | 'tobu_sano'
  | 'tobu_koizumi'
  | 'tobu_kiryu'
  | 'tobu_nikko'
  | 'tobu_utsunomiya'
  | 'tobu_kinugawa'
  | 'tobu_urban_park'
  | 'yagan'
  | 'aizu'
  | 'jr_yamagata_shinkansen'
  | 'jr_akita_shinkansen'
  | 'jr_ou_fukushima_shinjo'
  | 'jr_ou_shinjo_omagari'
  | 'jr_ou_omagari_akita'
  | 'jr_ou_akita_aomori'
  | 'fujikyu'
  | 'jr_gotemba'
  | 'izukyu'
  | 'izuhakone_sunzu'
  | 'jr_yamanote'
  | 'jr_keiyo'
  | 'jr_sotobo'
  | 'jr_sobu_main'
  | 'jr_narita'
  | 'jr_togane'
  | 'jr_kururi'
  | 'jr_chuo_sobu_local'
  | 'jr_keihin_tohoku_negishi'
  | 'jr_yokohama'
  | 'jr_nambu'
  | 'jr_tsurumi'
  | 'jr_uchibo'
  | 'jr_tokaido_shinkansen'
  | 'jr_sanyo_shinkansen'
  | 'jr_tokaido_atami_toyohashi'
  | 'jr_tokaido_toyohashi_maibara'
  | 'jr_tokaido_minoakasaka'
  | 'jr_biwako'
  | 'jr_kyoto'
  | 'jr_kobe'
  | 'jr_tohoku_kuroiso_fukushima'
  | 'jr_tohoku_fukushima_sendai'
  | 'jr_tohoku_sendai_ichinoseki'
  | 'jr_tohoku_rifu'
  | 'jr_tohoku_ichinoseki_morioka'
  | 'igr_iwate_ginga'
  | 'aoimori'
  | 'jr_senseki'
  | 'jr_senseki_tohoku'
  | 'jr_ishinomaki'
  | 'jr_rikuu_east'
  | 'jr_rikuu_west'
  | 'jr_senzan'
  | 'sendai_airport'
  | 'jr_kitakami'
  | 'jr_ofunato'
  | 'jr_ofunato_brt'
  | 'jr_kesennuma'
  | 'jr_kesennuma_brt'
  | 'jr_kamaishi'
  | 'jr_tazawako'
  | 'jr_yamada'
  | 'jr_hachinohe'
  | 'jr_ominato'
  | 'jr_tsugaru'
  | 'jr_gono'
  | 'jr_oga'
  // JR東海（東海エリア）
  | 'jr_chuo_west'
  | 'jr_takayama'
  | 'jr_kansai_nagoya_kameyama'
  | 'jr_kisei_kameyama_shingu'
  | 'jr_iida'
  | 'jr_minobu'
  | 'jr_taketoyo'
  | 'jr_taita'
  | 'jr_meisho'
  | 'jr_sangu'
  // JR西日本（近畿・関西エリア）
  | 'jr_osaka_loop'
  | 'jr_yumesaki'
  | 'jr_tozai'
  | 'jr_gakken_toshi'
  | 'jr_takarazuka'
  | 'jr_fukuchiyama_north'
  | 'jr_yamatoji'
  | 'jr_osaka_higashi'
  | 'jr_hanwa'
  | 'jr_kansai_airport'
  | 'jr_sagano'
  | 'jr_sanin_sonobe_kinosaki'
  | 'jr_kosei'
  | 'jr_kusatsu'
  | 'jr_nara'
  | 'jr_sakurai'
  | 'jr_wakayama'
  | 'jr_hokuriku_maibara_tsuruga'
  | 'jr_kinokuni'
  | 'jr_kansai_kameyama_kamo'
  | 'jr_sanyo_himeji_kamigori'
  | 'jr_ako'
  | 'jr_kakogawa'
  | 'jr_kishin'
  | 'jr_bantan'
  | 'jr_maizuru'
  | 'jr_obama'
  | 'jr_wadamisaki'
  // 甲信越エリア追加路線 (Batch 1: 9路線)
  | 'jr_koumi'
  | 'jr_iiyama'
  | 'jr_echigo'
  | 'jr_yahiko'
  | 'jr_chuo_tatsuno'
  | 'shinano_shinano'
  | 'nagano_dentetsu'
  | 'alpico_kamikochi'
  | 'ueda_bessho'
  // 関東エリア追加路線 (Batch 2-4: 79路線)
  | 'jr_agatsuma'
  | 'jr_karasuyama'
  | 'jr_nikko'
  | 'jr_mito'
  | 'jr_suigun'
  | 'jr_kashima'
  | 'toei_asakusa'
  | 'toei_mita'
  | 'toei_shinjuku'
  | 'toei_oedo'
  | 'toei_arakawa'
  | 'toei_nippori_toneri'
  | 'keio_line'
  | 'keio_new'
  | 'keio_sagamihara'
  | 'keio_keibajo'
  | 'keio_dobutsuen'
  | 'keio_takao'
  | 'keio_inokashira'
  | 'keisei_main'
  | 'keisei_oshiage'
  | 'keisei_kanamachi'
  | 'keisei_chiba'
  | 'keisei_chihara'
  | 'keisei_higashi_narita'
  | 'keisei_narita_sky_access'
  | 'keisei_matsudo'
  | 'keikyu_main'
  | 'keikyu_airport'
  | 'keikyu_daishi'
  | 'keikyu_zushi'
  | 'keikyu_kurihama'
  | 'seibu_shinjuku'
  | 'seibu_haijima'
  | 'seibu_tamako'
  | 'seibu_kokubunji'
  | 'seibu_seibuen'
  | 'seibu_tamagawa'
  | 'seibu_toshima'
  | 'seibu_sayama'
  | 'seibu_yamaguchi'
  | 'tokyu_meguro'
  | 'tokyu_denentoshi'
  | 'tokyu_oimachi'
  | 'tokyu_ikegami'
  | 'tokyu_tamagawa'
  | 'tokyu_setagaya'
  | 'tokyu_kodomonokuni'
  | 'saitama_rapid'
  | 'toyo_rapid'
  | 'yokohama_blue'
  | 'yokohama_green'
  | 'yurikamome'
  | 'tokyo_monorail'
  | 'tama_monorail'
  | 'chiba_monorail_1'
  | 'chiba_monorail_2'
  | 'shonan_monorail'
  | 'new_shuttle'
  | 'seaside_line'
  | 'utsunomiya_light_rail'
  | 'hokuso'
  | 'shibayama'
  | 'kanto_joso'
  | 'kanto_ryugasaki'
  | 'ryutetsu'
  | 'choshi'
  | 'kominato'
  | 'isumi'
  | 'yamaman_yukarigaoka'
  | 'enoden'
  | 'hakone_tozan'
  | 'hakone_cable'
  | 'izuhakone_daiyuzan'
  | 'joshin'
  | 'jomo'
  | 'moka'
  | 'kashima_rinkai'
  | 'hitachinaka'
  // 東北エリア＋米坂線追加路線 (14路線)
  | 'jr_yonesaka'
  | 'jr_aterazawa'
  | 'jr_hanawa'
  | 'sendai_subway_namboku'
  | 'sendai_subway_tozai'
  | 'sanriku_rias'
  | 'konan_konan'
  | 'konan_owani'
  | 'tsugaru_railway'
  | 'akita_nairiku'
  | 'yuri_kogen'
  | 'yamagata_flower_nagai'
  | 'abukuma_express'
  | 'fukushima_iizaka'
  // 本州全路線補完 (Wave 0: 既存エリア補完5路線)
  | 'jr_hokkaido_shinkansen'
  | 'jr_gala_yuzawa'
  | 'jr_hanwa_hagoromo'
  | 'watarase_keikoku'
  | 'disney_resort_line'
  | 'ainokaze_toyama'
  | 'echizen_katsuyama_eiheiji'
  | 'echizen_mikuni_awara'
  | 'fukui_fukubu'
  | 'hapi_line_fukui'
  | 'hokutetsu_asanogawa'
  | 'hokutetsu_ishikawa'
  | 'ir_ishikawa'
  | 'jr_etsumi_hoku'
  | 'jr_himi'
  | 'jr_johana'
  | 'jr_nanao'
  | 'kurobe_cable'
  | 'kurobe_gorge'
  | 'manyosen'
  | 'noto_nanao'
  | 'tateyama_cable'
  | 'toyama_chitetsu_fujikoshi_kamidaki'
  | 'toyama_chitetsu_loop'
  | 'toyama_chitetsu_main'
  | 'toyama_chitetsu_tateyama'
  | 'toyama_chitetsu_toyamako'
  | 'toyama_chitetsu_tram'
  | 'aichi_loop'
  | 'akechi'
  | 'aonami'
  | 'asunarou_hachioji'
  | 'asunarou_utsube'
  | 'entetsu'
  | 'gakunan'
  | 'iga_railway'
  | 'ise_railway'
  | 'jukkoku_cable'
  | 'linimo'
  | 'nagaragawa'
  | 'nagoya_higashiyama'
  | 'nagoya_kamiiida'
  | 'nagoya_meijo'
  | 'nagoya_meiko'
  | 'nagoya_sakuradori'
  | 'nagoya_tsurumai'
  | 'oigawa_ikawa'
  | 'oigawa_main'
  | 'sangi_hokusei'
  | 'sangi_sangi'
  | 'shizutetsu'
  | 'tarumi'
  | 'tenhama'
  | 'tkj_johoku'
  | 'toyotetsu_atsumi'
  | 'toyotetsu_azumada'
  | 'yoro'
  | 'yutorito'
  | 'meitetsu_airport'
  | 'meitetsu_bisai'
  | 'meitetsu_chikko'
  | 'meitetsu_chita_new'
  | 'meitetsu_gamagori'
  | 'meitetsu_hashima'
  | 'meitetsu_hiromi'
  | 'meitetsu_inuyama'
  | 'meitetsu_kakamigahara'
  | 'meitetsu_komaki'
  | 'meitetsu_kowa'
  | 'meitetsu_mikawa_umi'
  | 'meitetsu_mikawa_yama'
  | 'meitetsu_nagoya'
  | 'meitetsu_nishio'
  | 'meitetsu_seto'
  | 'meitetsu_takehana'
  | 'meitetsu_tokoname'
  | 'meitetsu_toyokawa'
  | 'meitetsu_toyota'
  | 'meitetsu_tsushima'
  | 'eiden_eizan'
  | 'eiden_kurama'
  | 'hankai_hankai'
  | 'hankai_uemachi'
  | 'hojo_railway'
  | 'keifuku_eizan_cable'
  | 'kishu_railway'
  | 'kita_osaka_kyuko'
  | 'kobe_hokushin'
  | 'kobe_kaigan'
  | 'kobe_portliner'
  | 'kobe_rokko_liner'
  | 'kobe_seishin_yamate'
  | 'kyoto_karasuma'
  | 'kyoto_tozai'
  | 'mizuma'
  | 'noseden_myoken'
  | 'noseden_nissei'
  | 'ohmi_main'
  | 'ohmi_taga'
  | 'ohmi_yokaichi'
  | 'osaka_metro_chuo'
  | 'osaka_metro_imazatosuji'
  | 'osaka_metro_midosuji'
  | 'osaka_metro_nagahori'
  | 'osaka_metro_nanko'
  | 'osaka_metro_sakaisuji'
  | 'osaka_metro_sennichimae'
  | 'osaka_metro_tanimachi'
  | 'osaka_metro_yotsubashi'
  | 'osaka_monorail_main'
  | 'osaka_monorail_saito'
  | 'randen_arashiyama'
  | 'randen_kitano'
  | 'sagano_scenic'
  | 'sanyo_aboshi'
  | 'sanyo_main'
  | 'shigaraki'
  | 'shintetsu_ao'
  | 'shintetsu_arima'
  | 'shintetsu_kobe_kosoku'
  | 'shintetsu_koentoshi'
  | 'shintetsu_sanda'
  | 'tantetsu_miyafuku'
  | 'tantetsu_miyamai'
  | 'tantetsu_miyatoyo'
  | 'wakayama_kishigawa'
  | 'hankyu_arashiyama'
  | 'hankyu_imazu_north'
  | 'hankyu_imazu_south'
  | 'hankyu_itami'
  | 'hankyu_kobe'
  | 'hankyu_kobe_kosoku'
  | 'hankyu_koyo'
  | 'hankyu_kyoto'
  | 'hankyu_minoo'
  | 'hankyu_senri'
  | 'hankyu_takarazuka'
  | 'hanshin_kobe_kosoku'
  | 'hanshin_main'
  | 'hanshin_mukogawa'
  | 'hanshin_namba'
  | 'keihan_cable'
  | 'keihan_ishiyama_sakamoto'
  | 'keihan_katano'
  | 'keihan_keishin'
  | 'keihan_main'
  | 'keihan_nakanoshima'
  | 'keihan_oto'
  | 'keihan_uji'
  | 'kintetsu_domyoji'
  | 'kintetsu_gose'
  | 'kintetsu_ikoma'
  | 'kintetsu_ikoma_cable'
  | 'kintetsu_kashihara'
  | 'kintetsu_keihanna'
  | 'kintetsu_kyoto'
  | 'kintetsu_minami_osaka'
  | 'kintetsu_nagano'
  | 'kintetsu_nagoya'
  | 'kintetsu_namba'
  | 'kintetsu_nara'
  | 'kintetsu_nishishigi_cable'
  | 'kintetsu_osaka'
  | 'kintetsu_shigi'
  | 'kintetsu_shima'
  | 'kintetsu_suzuka'
  | 'kintetsu_tawaramoto'
  | 'kintetsu_tenri'
  | 'kintetsu_toba'
  | 'kintetsu_yamada'
  | 'kintetsu_yoshino'
  | 'kintetsu_yunoyama'
  | 'nankai_airport'
  | 'nankai_cable'
  | 'nankai_kada'
  | 'nankai_koya'
  | 'nankai_main'
  | 'nankai_semboku'
  | 'nankai_shiomibashi'
  | 'nankai_takashinohama'
  | 'nankai_tanagawa'
  | 'nankai_wakayamako'
  | 'astram_line'
  | 'chizu_express'
  | 'hiroden_1'
  | 'hiroden_2'
  | 'hiroden_3'
  | 'hiroden_5'
  | 'hiroden_6'
  | 'hiroden_7'
  | 'hiroden_8'
  | 'hiroden_9'
  | 'ibara_railway'
  | 'ichibata_kita_matsue'
  | 'ichibata_taisha'
  | 'jr_fukuen'
  | 'jr_gantoku'
  | 'jr_geibi'
  | 'jr_hakubi'
  | 'jr_inbi'
  | 'jr_kabe'
  | 'jr_kibi'
  | 'jr_kishin_west'
  | 'jr_kisuki'
  | 'jr_kure'
  | 'jr_mine'
  | 'jr_onoda'
  | 'jr_sakai'
  | 'jr_sanin_izumoshi_masuda'
  | 'jr_sanin_kinosaki_tottori'
  | 'jr_sanin_masuda_shimonoseki'
  | 'jr_sanin_senzaki'
  | 'jr_sanin_tottori_yonago'
  | 'jr_sanin_yonago_izumoshi'
  | 'jr_sanyo_itozaki_iwakuni'
  | 'jr_sanyo_iwakuni_shimonoseki'
  | 'jr_sanyo_kamigori_okayama'
  | 'jr_sanyo_okayama_itozaki'
  | 'jr_seto_ohashi'
  | 'jr_tsuyama'
  | 'jr_ube'
  | 'jr_uno'
  | 'jr_yamaguchi'
  | 'mizushima_rinkai'
  | 'nishikigawa'
  | 'okaden_higashiyama'
  | 'okaden_seikibashi'
  | 'wakasa_railway'
  | 'amanohashidate_cable'
  | 'hieizan_cable'
  | 'kurama_cable'
  | 'maya_cable'
  | 'mitake_cable'
  | 'oyama_cable'
  | 'rokko_cable'
  | 'seikan_tunnel_cable'
  | 'takao_cable'
  | 'tsukuba_cable'
  | (string & {});



// 列車種別キー（東上線＋埼京線＋武蔵野線＋つくばエクスプレス＋中央線＋東京メトロ＋西武線＋秩父鉄道＋新幹線＋汎用）
export type TrainTypeKey =
  | 'local'                   // 普通 / 各駅停車
  | 'regular'                 // 普通（むさしの号・しもうさ号・中央本線・篠ノ井線・大糸線等）
  | 'section_semi_exp'            // 区間準急（東武線等）
  | 'semi_exp'                 // 準急
  | 'commuter_semi_exp'           // 通勤準急（西武線等）
  | 'section_exp'             // 区間急行（東武線等）
  | 'express'                 // 急行（急行秩父路、東武線等）
  | 'commuter_exp'            // 通勤急行（副都心線、西武線等）
  | 'rapid'                   // 快速（埼京線、つくばエクスプレス、中央線、西武線、会津・野岩線等）
  | 'rapid_acty'              // 快速アクティー（東海道線）
  | 'rapid_rabbit'            // 快速ラビット（宇都宮線）
  | 'rapid_urban'             // 快速アーバン（高崎線）
  | 'commuter_rapid'          // 通勤快速（埼京線、中央線、つくばエクスプレス等）
  | 'semi_rapid'              // 区間快速（つくばエクスプレス、東武線等）
  | 'special_rapid'           // 特別快速（中央線等）
  | 'chuo_special_rapid'      // 中央特快（中央線）
  | 'ome_special_rapid'       // 青梅特快（中央線）
  | 'commuter_special_rapid'  // 通勤特快（中央線）
  | 'limited_exp'             // 特急（あずさ・かいじ・スペーシア・リバティ・りょうもう・きぬ・けごん・東急特急等）
  | 'commuter_limited_exp'    // 通勤特急（東急東横線・みなとみらい線等）
  | 'rapid_exp'               // 快速急行
  | 'kawagoe_exp'              // 川越特急
  | 'tj_liner'                 // TJライナー
  | 'th_liner'                // THライナー（日比谷線・東武スカイツリーライン直通）
  | 's_train'                  // S-TRAIN（西武・メトロ・東急直通）
  | 'sl'                      // SL（パレオエクスプレス）
  | 'sl_taiju'                // SL大樹（東武鬼怒川線・日光線）
  | 'aizu_ozatoro'            // お座トロ展望列車（会津鉄道）
  | 'substitution_bus'        // 代行バス（陸羽東線 鳴子温泉～新庄・山田線・津軽線・北上線等）
  | 'brt'                     // BRT（気仙沼線BRT・大船渡線BRT）
  | 'hayabusa'                // はやぶさ（東北新幹線）
  | 'hayate'                  // はやて（東北新幹線）
  | 'yamabiko'                // やまびこ（東北新幹線）
  | 'nasuno'                  // なすの（東北新幹線）
  | 'tsubasa'                 // つばさ（山形新幹線直通）
  | 'komachi'                 // こまち（秋田新幹線直通）
  | 'toki'                    // とき（上越新幹線）
  | 'tanigawa'                // たにがわ（上越新幹線）
  | 'kagayaki'                // かがやき（北陸新幹線）
  | 'hakutaka'                // はくたか（北陸新幹線）
  | 'asama'                   // あさま（北陸新幹線）
  | 'tsurugi'                 // つるぎ（北陸新幹線）
  | 'nozomi'                  // のぞみ（東海道・山陽新幹線）
  | 'hikari'                  // ひかり（東海道・山陽新幹線）
  | 'kodama'                  // こだま（東海道・山陽新幹線）
  | 'mizuho'                  // みずほ（山陽・九州新幹線）
  | 'sakura'                  // さくら（山陽・九州新幹線）
  | 'tsubame'                 // つばめ（山陽・九州新幹線）
  | 'new_rapid'               // 新快速（JR東海・JR西日本）
  | 'homeliner'               // ホームライナー（JR東海）
  | 'direct_rapid'            // 直通快速（JR西日本 おおさか東線・東西線・大和路線等）
  | 'yamatoji_rapid'          // 大和路快速（JR西日本 大和路線・大阪環状線）
  | 'kanku_rapid'             // 関空快速（JR西日本 阪和線・関西空港線・大阪環状線）
  | 'kishuji_rapid'           // 紀州路快速（JR西日本 阪和線・きのくに線・大阪環状線）
  | 'tambaji_rapid'           // 丹波路快速（JR西日本 宝塚線・福知山線）
  | 'miyako_rapid'            // みやこ路快速（JR西日本 奈良線）
  | 'rapid_mie'               // 快速みえ（JR東海 関西本線・伊勢鉄道・紀勢本線・参宮線）
  | 'access_exp'              // アクセス特急・エアポート快特（京成・北総・浅草線・京急）
  | 'liner'                   // 京王ライナー・拝島ライナー・ウィング号・ろくもん等
  | 'mu_sky'                  // ミュースカイ（名鉄）
  | 'rapid_limited_exp'       // 快速特急（名鉄・京急等）
  | 'semi_limited_exp'        // 準特急（阪急等）
  | 'direct_limited_exp'      // 直通特急（阪神・山陽）
  | 's_limited_exp'           // S特急（山陽）
  | 'section_limited_exp'     // 区間特急（阪神）
  | 'commuter_rapid_exp'      // 通勤快急（京阪等）
  | 'midnight_exp'            // 深夜急行（京阪等）
  | 'airport_exp'             // 空港急行（南海等）
  | 'test_run'                // 試運転・臨時列車デフォルト
  | (string & {});

export interface TrainTypeConfig {
  key: TrainTypeKey;
  name: string;        // 例: '快速急行'
  nameEn: string;      // 例: 'Rapid Express'
  shortName: string;   // 例: '快急'
  color: string;       // HEX
  textColor: string;   // HEX
  bgColor: string;     // HEX
  borderColor: string;
}

/**
 * 試運転・臨時列車用のカスタム種別設定
 */
export interface CustomTrainTypeConfig {
  name: string;        // 任意の種別名 (例: '試運転', '臨時', '団体', 'Fライナー急行')
  shortName?: string;  // 任意の略称 (例: '試', '臨時', '団体')
  color?: string;      // 任意のバッジ・ピンカラー (HEX, 例: '#0284c7')
}

export interface StationFacilities {
  elevator: boolean;
  restroom: boolean;
  multipurposeToilet: boolean;
  waitingRoom: boolean;
  ticketOffice: boolean;
}

export interface Station {
  id: string;          // 例: 'TJ-01', 'JA-12'
  stationNumber?: string; // 公式・表示用駅ナンバリング (例: 'JU-01', 'TJ-01')。ナンバリングなし駅は未定義
  lineId: LineId;      // 所属路線 ('tobu_tojo', 'jr_saikyo' 等)
  number: number;      // ナンバリング番号または駅順
  name: string;        // '池袋'
  nameKana: string;    // 'いけぶくろ'
  nameEn: string;      // 'Ikebukuro'
  lat: number;
  lng: number;
  transfers: string[]; // 乗り換え路線
  address: string;
  facilities: StationFacilities;
  stoppingTypes: TrainTypeKey[]; // 各種別の停車有無
  isMajor?: boolean;   // 広域ズーム時にも表示する主要駅フラグ
  platforms: {
    inbound: string;  // 上りホーム番線 (例: '1・2番線')
    outbound: string; // 下りホーム番線 (例: '3・4番線')
  };
  platformCoordinates?: {
    inbound?: { lat: number; lng: number; name?: string };
    outbound?: { lat: number; lng: number; name?: string };
  };
}

export type Direction = 'inbound' | 'outbound'; // inbound = 上り, outbound = 下り

export interface StationStopTime {
  stationId: string;
  arrivalTime: string;   // 'HH:MM:SS'
  departureTime: string; // 'HH:MM:SS'
  isPassing?: boolean;   // 通過駅の場合 true
  trainNumber?: string;  // この駅発車時から適用される列車番号（オプショナル）
}

/**
 * 区間別列車番号定義
 * 同一運行（Trip）内で途中で列車番号が変わる場合に使用
 */
export interface TrainNumberSection {
  trainNumber: string;    // その区間での公式列車番号 (例: '9028M', '9731M', 'E151K')
  fromStationId: string;  // 適用開始駅ID (例: 'ueno', 'TJ-11')
  toStationId?: string;   // 適用終了駅ID（省略時は次セクションまで、または終着駅）
  trainType?: TrainTypeKey; // 区間内で種別も変化する場合に指定 (例: 'rapid_exp' -> 'express')
  reason?: 'DIRECTION_REVERSAL' | 'THROUGH_LINE' | 'OPERATOR_BOUNDARY';
}

/**
 * 併結運転情報
 */
export interface CouplingConfig {
  coupledTripId: string;       // 併結相手の tripId
  coupledTrainNumber: string;  // 併結相手の公式列車番号 (例: '9028M')
  coupledCars: number;         // 併結相手の車両両数 (例: 5)
  fromStationId: string;       // 併結開始駅 (例: 'atami')
  toStationId: string;         // 併結終了駅 (例: 'tokyo')
  role: 'PRIMARY' | 'SECONDARY'; // 主編成（親）または従属編成（子）
  coupledDestination?: string; // 併結相手の行先名 (例: '長瀞')
}

export interface TimetableTrip {
  tripId: string;         // 一意の内部識別ID
  lineId: LineId;         // 所属路線
  trainId?: string;       // データソース内部の列車識別ID (例: '113841', '42765')
  trainNumber?: string;   // 鉄道公式の列車番号 (代表値 / 始発駅発車時) (例: '1001レ', '1044K')
  trainNumberSections?: TrainNumberSection[]; // 区間別列車番号リスト
  coupling?: CouplingConfig;                  // 併結運転設定
  trainType: TrainTypeKey;
  customTrainType?: CustomTrainTypeConfig;    // カスタム種別名・カラー設定
  trainName?: string;         // 列車名・愛称・号数 (例: 'あずさ9号', 'DLばんえつ物語', 'ひたち1号')
  isTestTrain?: boolean;      // 試運転・臨時列車クリエイターによる生成フラグ
  direction: Direction;
  originStationId: string;
  destinationStationId: string;
  customOrigin?: string;      // 直通列車の本来の始発駅名 (例: 新宿, 東京, 松本)
  customDestination?: string; // 直通列車の行先名 (例: 元町・中華街, 新木場, 海老名)
  throughTripId?: string;     // 直通先トリップID（境界駅で接続する他路線側のトリップID）
  throughLineId?: LineId;     // 直通先路線ID
  prevTripId?: string;        // 直通元トリップID
  prevLineId?: LineId;        // 直通元路線ID
  cars: number;           // 10両, 8両, 4両
  isHoliday: boolean;     // 平日 / 土休日
  stops: StationStopTime[];
}

export type TrainStatus = 'RUNNING' | 'STOPPING' | 'TERMINATED';

export interface ActiveTrain {
  tripId: string;
  lineId: LineId;            // 所属路線
  trainId?: string;          // 内部ID
  trainNumber?: string;      // 現在走行区間の公式列車番号（併結時は '8078M + 9028M'）
  trainName?: string;        // 列車名・愛称・号数 (例: 'あずさ9号', 'DLばんえつ物語')
  trainNumberSections?: TrainNumberSection[];
  coupling?: CouplingConfig;
  isCoupledActive?: boolean; // 現在併結状態で走行中か
  totalCars?: number;        // 併結時の合計両数 (例: 14両)
  trainType: TrainTypeKey;
  customTrainType?: CustomTrainTypeConfig;
  isTestTrain?: boolean;
  direction: Direction;
  originStationId: string;
  destinationStationId: string;
  customOrigin?: string;
  customDestination?: string;
  throughTripId?: string;    // 直通先トリップID
  throughLineId?: LineId;    // 直通先路線ID
  prevTripId?: string;       // 直通元トリップID
  prevLineId?: LineId;       // 直通元路線ID
  cars: number;
  status: TrainStatus;
  currentLat: number;
  currentLng: number;
  heading: number;           // 進行方向 (度数: 0〜360)
  currentStationId?: string; // 停車中の駅、または直前の駅
  nextStationId: string;     // 次の停車駅または次の通過駅
  nextStopStationId: string; // 次の停車駅
  progressPercent: number;   // 駅間の進捗率 (0.0 〜 1.0)
  speedKmh: number;          // 想定時速 (km/h)
  delayMinutes: number;      // 遅延時間(分)
  departureTime: string;     // 現駅発車時刻または直前駅発車時刻
  arrivalTimeNext: string;   // 次駅到着予定時刻
  stops: StationStopTime[];
}

export interface DepartureInfo {
  tripId: string;
  lineId: LineId;
  trainType: TrainTypeKey;
  customTrainType?: CustomTrainTypeConfig;
  trainName?: string;
  destination: string;
  departureTime: string;
  platform: string;
  cars: number;
  delayMinutes: number;
  statusText: string;
  minutesUntil: number;
}

// 線路軌道セグメント
export interface TrackSegment {
  id?: string;
  segmentId?: string;
  fromStationId: string;
  toStationId: string;
  fromName?: string;
  toName?: string;
  coordinates: [number, number][];
  direction?: 'inbound' | 'outbound' | 'both';
  variant?: string;
}

// 発車情報生データ
export interface RawStationDeparture {
  h: number;
  m: number;
  time: string;
  t: TrainTypeKey;
  d: string;
  no: string;
  sec: number;
  tripId?: string;
  trainName?: string;
  customTrainType?: CustomTrainTypeConfig;
}

export type StationTimetableStore = {
  [day in 'weekday' | 'holiday']: {
    [stationId: string]: {
      inbound: RawStationDeparture[];
      outbound: RawStationDeparture[];
    };
  };
};

export interface LineDirectionNames {
  inbound: string;       // 例: '池袋方面', '新宿・大崎方面'
  outbound: string;      // 例: '森林公園・小川町・寄居方面', '大宮・川越方面'
  inboundFull: string;   // 例: '上り 池袋方面', '上り 新宿・大崎方面'
  outboundFull: string;  // 例: '下り 森林公園・小川町・寄居方面', '下り 大宮・川越方面'
  inboundShort: string;  // 例: '上り（池袋方面）', '上り（大崎方面）'
  outboundShort: string; // 例: '下り（寄居方面）', '下り（川越方面）'
}

// 路線メタデータ
export type RegionArea = 'kanto' | 'koshinetsu' | 'tohoku' | 'hokuriku' | 'tokai' | 'kansai' | 'chugoku';

export interface LineMeta {
  id: LineId;
  name: string;             // '東武東上線', 'JR埼京線・川越線'
  shortName: string;        // '東上線', '埼京線'
  operator: string;         // '東武鉄道', 'JR東日本'
  area?: RegionArea;
  lineColor: string;        // ブランドメインカラー (例: '#001e62', '#00ac9a')
  accentColor: string;      // アクセントカラー
  defaultCars?: number;     // 路線の標準両数 (例: 10, 6, 4, 3)
  defaultBounds: [[number, number], [number, number]]; // 路線全体が見渡せる初期領域 [[南緯, 西経], [北緯, 東経]]
  directionNames: LineDirectionNames;
}

// 路線定義モジュール（プラグイン単位）
export interface LineDefinition extends LineMeta {
  stations: Station[];
  trackSegments: TrackSegment[];
  trainTypes: Record<string, TrainTypeConfig>;
  stationTimetables: StationTimetableStore;
  globalTimetable: TimetableTrip[];
}

/**
 * 直通運転連結タイムライン用の駅停車情報
 */
export interface ThroughChainStop {
  stationId: string;
  stationName: string;
  stationNumber?: string;
  lineId: LineId;
  lineName: string;
  lineShortName: string;
  lineColor: string;
  arrivalTime: string;
  departureTime: string;
  isPassing: boolean;
  tripId: string;
  trainType: TrainTypeKey;
  customTrainType?: CustomTrainTypeConfig;
  trainNumber?: string;
  trainName?: string;
  isBoundary?: boolean;
  boundaryInfo?: {
    prevLineId: LineId;
    nextLineId: LineId;
    prevLineName: string;
    nextLineName: string;
    prevTrainType?: TrainTypeKey;
    nextTrainType?: TrainTypeKey;
    prevCustomTrainType?: CustomTrainTypeConfig;
    nextCustomTrainType?: CustomTrainTypeConfig;
    prevTrainNumber?: string;
    nextTrainNumber?: string;
  };
  trainNumberChange?: string;
  couplingStart?: boolean;
  couplingEnd?: boolean;
}

/**
 * 列車詳細における直通運行チェーン全体のサマリー
 */
export interface ThroughChainSummary {
  trips: TimetableTrip[];
  stops: ThroughChainStop[];
  lines: {
    lineId: LineId;
    name: string;
    shortName: string;
    lineColor: string;
    initialTrainType: TrainTypeKey;
    initialCustomTrainType?: CustomTrainTypeConfig;
    initialTrainNumber?: string;
  }[];
  hasMultipleLines: boolean;
}
