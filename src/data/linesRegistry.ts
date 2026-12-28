import type { LineDefinition, LineId, RegionArea, Station, TrackSegment, TrainTypeConfig, TimetableTrip, StationTimetableStore, CustomTrainTypeConfig } from '../types';
import { tokaidoShinkansenLine } from './lines/jr_tokaido_shinkansen';
import { sanyoShinkansenLine } from './lines/jr_sanyo_shinkansen';
import { tohokuShinkansenLine } from './lines/jr_tohoku_shinkansen';
import { jrHokkaidoShinkansenLine } from './lines/jr_hokkaido_shinkansen';
import { joetsuShinkansenLine } from './lines/jr_joetsu_shinkansen';
import { hokurikuShinkansenLine } from './lines/jr_hokuriku_shinkansen';
import { yamagataShinkansenLine } from './lines/jr_yamagata_shinkansen';
import { akitaShinkansenLine } from './lines/jr_akita_shinkansen';
import { yamanoteLine } from './lines/jr_yamanote';
import { keihinTohokuNegishiLine } from './lines/jr_keihin_tohoku_negishi';
import { uenoTokyoLine } from './lines/jr_ueno_tokyo';
import { shonanShinjukuLine } from './lines/jr_shonan_shinjuku';
import { tokaidoLine } from './lines/jr_tokaido';
import { yokosukaLine } from './lines/jr_yokosuka';
import { chuoLine } from './lines/jr_chuo';
import { chuoSobuLocalLine } from './lines/jr_chuo_sobu_local';
import { sobuRapidLine } from './lines/jr_sobu_rapid';
import { utsunomiyaLine } from './lines/jr_utsunomiya';
import { takasakiLine } from './lines/jr_takasaki';
import { jobanRapidLine } from './lines/jr_joban_rapid';
import { jobanLocalLine } from './lines/jr_joban_local';
import { saikyoLine } from './lines/jr_saikyo';
import { musashinoLine } from './lines/jr_musashino';
import { keiyoLine } from './lines/jr_keiyo';
import { yokohamaLine } from './lines/jr_yokohama';
import { nambuLine } from './lines/jr_nambu';
import { tsurumiLine } from './lines/jr_tsurumi';
import { sotetsuJrDirectLine } from './lines/jr_sotetsu_jr_direct';
import { kawagoeLine } from './lines/jr_kawagoe';
import { hachikoLine } from './lines/jr_hachiko';
import { omeLine } from './lines/jr_ome';
import { itsukaichiLine } from './lines/jr_itsukaichi';
import { sobuMainLine } from './lines/jr_sobu_main';
import { naritaLine } from './lines/jr_narita';
import { sotoboLine } from './lines/jr_sotobo';
import { uchiboLine } from './lines/jr_uchibo';
import { toganeLine } from './lines/jr_togane';
import { kururiLine } from './lines/jr_kururi';
import { ryomoLine } from './lines/jr_ryomo';
import { jrAgatsumaLine } from './lines/jr_agatsuma';
import { jrKarasuyamaLine } from './lines/jr_karasuyama';
import { jrNikkoLine } from './lines/jr_nikko';
import { jrMitoLine } from './lines/jr_mito';
import { jrSuigunLine } from './lines/jr_suigun';
import { jrKashimaLine } from './lines/jr_kashima';
import { itoLine } from './lines/jr_ito';
import { chuoMainLine } from './lines/jr_chuo_main';
import { jrChuoTatsunoLine } from './lines/jr_chuo_tatsuno';
import { shinonoiLine } from './lines/jr_shinonoi';
import { oitoEastLine } from './lines/jr_oito_east';
import { jrKoumiLine } from './lines/jr_koumi';
import { jrIiyamaLine } from './lines/jr_iiyama';
import { joetsuLine } from './lines/jr_joetsu';
import { shinetsuTakasakiYokokawaLine } from './lines/jr_shinetsu_takasaki_yokokawa';
import { shinetsuNaoetsuNiigataLine } from './lines/jr_shinetsu_naoetsu_niigata';
import { jrEchigoLine } from './lines/jr_echigo';
import { jrYahikoLine } from './lines/jr_yahiko';
import { hakushinLine } from './lines/jr_hakushin';
import { uetsuMainLine } from './lines/jr_uetsu_main';
import { jobanTorideIwakiLine } from './lines/jr_joban_toride_iwaki';
import { jobanIwakiSendaiLine } from './lines/jr_joban_iwaki_sendai';
import { tohokuKuroisoFukushimaLine } from './lines/jr_tohoku_kuroiso_fukushima';
import { tohokuFukushimaSendaiLine } from './lines/jr_tohoku_fukushima_sendai';
import { tohokuSendaiIchinosekiLine } from './lines/jr_tohoku_sendai_ichinoseki';
import { tohokuRifuLine } from './lines/jr_tohoku_rifu';
import { tohokuIchinosekiMoriokaLine } from './lines/jr_tohoku_ichinoseki_morioka';
import { senzanLine } from './lines/jr_senzan';
import { sensekiLine } from './lines/jr_senseki';
import { sensekiTohokuLine } from './lines/jr_senseki_tohoku';
import { ishinomakiLine } from './lines/jr_ishinomaki';
import { ouFukushimaShinjoLine } from './lines/jr_ou_fukushima_shinjo';
import { ouShinjoOmagariLine } from './lines/jr_ou_shinjo_omagari';
import { ouOmagariAkitaLine } from './lines/jr_ou_omagari_akita';
import { ouAkitaAomoriLine } from './lines/jr_ou_akita_aomori';
import { tazawakoLine } from './lines/jr_tazawako';
import { kitakamiLine } from './lines/jr_kitakami';
import { kamaishiLine } from './lines/jr_kamaishi';
import { yamadaLine } from './lines/jr_yamada';
import { hachinoheLine } from './lines/jr_hachinohe';
import { hanawaLine } from './lines/jr_hanawa';
import { ominatoLine } from './lines/jr_ominato';
import { tsugaruLine } from './lines/jr_tsugaru';
import { gonoLine } from './lines/jr_gono';
import { ogaLine } from './lines/jr_oga';
import { banetsuEastLine } from './lines/jr_banetsu_east';
import { banetsuWestLine } from './lines/jr_banetsu_west';
import { tadamiLine } from './lines/jr_tadami';
import { yonesakaLine } from './lines/jr_yonesaka';
import { aterazawaLine } from './lines/jr_aterazawa';
import { rikuuEastLine } from './lines/jr_rikuu_east';
import { rikuuWestLine } from './lines/jr_rikuu_west';
import { kesennumaLine } from './lines/jr_kesennuma';
import { kesennumaBrtLine } from './lines/jr_kesennuma_brt';
import { ofunatoLine } from './lines/jr_ofunato';
import { ofunatoBrtLine } from './lines/jr_ofunato_brt';
import { jrGalaYuzawaLine } from './lines/jr_gala_yuzawa';
import { tokaidoAtamiToyohashiLine } from './lines/jr_tokaido_atami_toyohashi';
import { tokaidoToyohashiMaibaraLine } from './lines/jr_tokaido_toyohashi_maibara';
import { tokaidoMinoakasakaLine } from './lines/jr_tokaido_minoakasaka';
import { gotembaLine } from './lines/jr_gotemba';
import { jrMinobuLine } from './lines/jr_minobu';
import { jrIidaLine } from './lines/jr_iida';
import { jrChuoWestLine } from './lines/jr_chuo_west';
import { jrTaitaLine } from './lines/jr_taita';
import { jrTakayamaLine } from './lines/jr_takayama';
import { jrKansaiNagoyaKameyamaLine } from './lines/jr_kansai_nagoya_kameyama';
import { jrTaketoyoLine } from './lines/jr_taketoyo';
import { jrKiseiKameyamaShinguLine } from './lines/jr_kisei_kameyama_shingu';
import { jrMeishoLine } from './lines/jr_meisho';
import { jrSanguLine } from './lines/jr_sangu';
import { jrBiwakoLine } from './lines/jr_biwako';
import { jrKyotoLine } from './lines/jr_kyoto';
import { jrKobeLine } from './lines/jr_kobe';
import { jrSanyoHimejiKamigoriLine } from './lines/jr_sanyo_himeji_kamigori';
import { jrAkoLine } from './lines/jr_ako';
import { jrOsakaLoopLine } from './lines/jr_osaka_loop';
import { jrYumesakiLine } from './lines/jr_yumesaki';
import { jrTozaiLine } from './lines/jr_tozai';
import { jrGakkenToshiLine } from './lines/jr_gakken_toshi';
import { jrTakarazukaLine } from './lines/jr_takarazuka';
import { jrFukuchiyamaNorthLine } from './lines/jr_fukuchiyama_north';
import { jrOsakaHigashiLine } from './lines/jr_osaka_higashi';
import { jrYamatojiLine } from './lines/jr_yamatoji';
import { jrNaraLine } from './lines/jr_nara';
import { jrSakuraiLine } from './lines/jr_sakurai';
import { jrWakayamaLine } from './lines/jr_wakayama';
import { jrHanwaLine } from './lines/jr_hanwa';
import { jrKansaiAirportLine } from './lines/jr_kansai_airport';
import { jrKinokuniLine } from './lines/jr_kinokuni';
import { jrKoseiLine } from './lines/jr_kosei';
import { jrKusatsuLine } from './lines/jr_kusatsu';
import { jrHokurikuMaibaraTsurugaLine } from './lines/jr_hokuriku_maibara_tsuruga';
import { jrSaganoLine } from './lines/jr_sagano';
import { jrSaninSonobeKinosakiLine } from './lines/jr_sanin_sonobe_kinosaki';
import { jrMaizuruLine } from './lines/jr_maizuru';
import { jrObamaLine } from './lines/jr_obama';
import { jrKakogawaLine } from './lines/jr_kakogawa';
import { jrBantanLine } from './lines/jr_bantan';
import { jrKishinLine } from './lines/jr_kishin';
import { jrWadamisakiLine } from './lines/jr_wadamisaki';
import { jrKansaiKameyamaKamoLine } from './lines/jr_kansai_kameyama_kamo';
import { oitoWestLine } from './lines/jr_oito_west';
import { jrHanwaHagoromoLine } from './lines/jr_hanwa_hagoromo';
import { jrEtsumiHokuLine } from './lines/jr_etsumi_hoku';
import { jrHimiLine } from './lines/jr_himi';
import { jrJohanaLine } from './lines/jr_johana';
import { jrNanaoLine } from './lines/jr_nanao';
import { jrFukuenLine } from './lines/jr_fukuen';
import { jrGantokuLine } from './lines/jr_gantoku';
import { jrGeibiLine } from './lines/jr_geibi';
import { jrHakubiLine } from './lines/jr_hakubi';
import { jrInbiLine } from './lines/jr_inbi';
import { jrKabeLine } from './lines/jr_kabe';
import { jrKibiLine } from './lines/jr_kibi';
import { jrKishinWestLine } from './lines/jr_kishin_west';
import { jrKisukiLine } from './lines/jr_kisuki';
import { jrKureLine } from './lines/jr_kure';
import { jrMineLine } from './lines/jr_mine';
import { jrOnodaLine } from './lines/jr_onoda';
import { jrSakaiLine } from './lines/jr_sakai';
import { jrSaninIzumoshiMasudaLine } from './lines/jr_sanin_izumoshi_masuda';
import { jrSaninKinosakiTottoriLine } from './lines/jr_sanin_kinosaki_tottori';
import { jrSaninMasudaShimonosekiLine } from './lines/jr_sanin_masuda_shimonoseki';
import { jrSaninSenzakiLine } from './lines/jr_sanin_senzaki';
import { jrSaninTottoriYonagoLine } from './lines/jr_sanin_tottori_yonago';
import { jrSaninYonagoIzumoshiLine } from './lines/jr_sanin_yonago_izumoshi';
import { jrSanyoItozakiIwakuniLine } from './lines/jr_sanyo_itozaki_iwakuni';
import { jrSanyoIwakuniShimonosekiLine } from './lines/jr_sanyo_iwakuni_shimonoseki';
import { jrSanyoKamigoriOkayamaLine } from './lines/jr_sanyo_kamigori_okayama';
import { jrSanyoOkayamaItozakiLine } from './lines/jr_sanyo_okayama_itozaki';
import { jrSetoOhashiLine } from './lines/jr_seto_ohashi';
import { jrTsuyamaLine } from './lines/jr_tsuyama';
import { jrUbeLine } from './lines/jr_ube';
import { jrUnoLine } from './lines/jr_uno';
import { jrYamaguchiLine } from './lines/jr_yamaguchi';
import { tkjJohokuLine } from './lines/tkj_johoku';
import { ginzaLine } from './lines/tokyo_metro_ginza';
import { marunouchiLine } from './lines/tokyo_metro_marunouchi';
import { hibiyaLine } from './lines/tokyo_metro_hibiya';
import { tozaiLine } from './lines/tokyo_metro_tozai';
import { chiyodaLine } from './lines/tokyo_metro_chiyoda';
import { yurakuchoLine } from './lines/tokyo_metro_yurakucho';
import { hanzomonLine } from './lines/tokyo_metro_hanzomon';
import { nambokuLine } from './lines/tokyo_metro_namboku';
import { fukutoshinLine } from './lines/tokyo_metro_fukutoshin';
import { toeiAsakusaLine } from './lines/toei_asakusa';
import { toeiMitaLine } from './lines/toei_mita';
import { toeiShinjukuLine } from './lines/toei_shinjuku';
import { toeiOedoLine } from './lines/toei_oedo';
import { toeiArakawaLine } from './lines/toei_arakawa';
import { toeiNipporiToneriLine } from './lines/toei_nippori_toneri';
import { tobuSkytreeLine } from './lines/tobu_skytree';
import { tobuIsesakiLine } from './lines/tobu_isesaki';
import { tobuKameidoLine } from './lines/tobu_kameido';
import { tobuDaishiLine } from './lines/tobu_daishi';
import { tobuSanoLine } from './lines/tobu_sano';
import { tobuKoizumiLine } from './lines/tobu_koizumi';
import { tobuKiryuLine } from './lines/tobu_kiryu';
import { tobuNikkoLine } from './lines/tobu_nikko';
import { tobuUtsunomiyaLine } from './lines/tobu_utsunomiya';
import { tobuKinugawaLine } from './lines/tobu_kinugawa';
import { tobuUrbanParkLine } from './lines/tobu_urban_park';
import { tojoLine } from './lines/tobu_tojo';
import { ogoseLine } from './lines/tobu_ogose';
import { seibuIkebukuroLine } from './lines/seibu_ikebukuro';
import { seibuYurakuchoLine } from './lines/seibu_yurakucho';
import { seibuToshimaLine } from './lines/seibu_toshima';
import { seibuSayamaLine } from './lines/seibu_sayama';
import { seibuShinjukuLine } from './lines/seibu_shinjuku';
import { seibuHaijimaLine } from './lines/seibu_haijima';
import { seibuTamakoLine } from './lines/seibu_tamako';
import { seibuKokubunjiLine } from './lines/seibu_kokubunji';
import { seibuSeibuenLine } from './lines/seibu_seibuen';
import { seibuTamagawaLine } from './lines/seibu_tamagawa';
import { seibuYamaguchiLine } from './lines/seibu_yamaguchi';
import { keioLineLine } from './lines/keio_line';
import { keioNewLine } from './lines/keio_new';
import { keioSagamiharaLine } from './lines/keio_sagamihara';
import { keioKeibajoLine } from './lines/keio_keibajo';
import { keioDobutsuenLine } from './lines/keio_dobutsuen';
import { keioTakaoLine } from './lines/keio_takao';
import { keioInokashiraLine } from './lines/keio_inokashira';
import { keiseiMainLine } from './lines/keisei_main';
import { keiseiOshiageLine } from './lines/keisei_oshiage';
import { keiseiKanamachiLine } from './lines/keisei_kanamachi';
import { keiseiChibaLine } from './lines/keisei_chiba';
import { keiseiChiharaLine } from './lines/keisei_chihara';
import { keiseiHigashiNaritaLine } from './lines/keisei_higashi_narita';
import { keiseiNaritaSkyAccessLine } from './lines/keisei_narita_sky_access';
import { keiseiMatsudoLine } from './lines/keisei_matsudo';
import { keikyuMainLine } from './lines/keikyu_main';
import { keikyuAirportLine } from './lines/keikyu_airport';
import { keikyuDaishiLine } from './lines/keikyu_daishi';
import { keikyuZushiLine } from './lines/keikyu_zushi';
import { keikyuKurihamaLine } from './lines/keikyu_kurihama';
import { odakyuOdawaraLine } from './lines/odakyu_odawara';
import { odakyuEnoshimaLine } from './lines/odakyu_enoshima';
import { odakyuTamaLine } from './lines/odakyu_tama';
import { tokyuToyokoLine } from './lines/tokyu_toyoko';
import { tokyuShinYokohamaLine } from './lines/tokyu_shin_yokohama';
import { tokyuMeguroLine } from './lines/tokyu_meguro';
import { tokyuDenentoshiLine } from './lines/tokyu_denentoshi';
import { tokyuOimachiLine } from './lines/tokyu_oimachi';
import { tokyuIkegamiLine } from './lines/tokyu_ikegami';
import { tokyuTamagawaLine } from './lines/tokyu_tamagawa';
import { tokyuSetagayaLine } from './lines/tokyu_setagaya';
import { tokyuKodomonokuniLine } from './lines/tokyu_kodomonokuni';
import { minatomiraiLine } from './lines/minatomirai';
import { sotetsuShinYokohamaLine } from './lines/sotetsu_shin_yokohama';
import { sotetsuMainLine } from './lines/sotetsu_main';
import { sotetsuIzuminoLine } from './lines/sotetsu_izumino';
import { saitamaRapidLine } from './lines/saitama_rapid';
import { toyoRapidLine } from './lines/toyo_rapid';
import { yokohamaBlueLine } from './lines/yokohama_blue';
import { yokohamaGreenLine } from './lines/yokohama_green';
import { tsukubaExpressLine } from './lines/tsukuba_express';
import { rinkaiLine } from './lines/rinkai';
import { tokyoMonorailLine } from './lines/tokyo_monorail';
import { yurikamomeLine } from './lines/yurikamome';
import { tamaMonorailLine } from './lines/tama_monorail';
import { chibaMonorail1Line } from './lines/chiba_monorail_1';
import { chibaMonorail2Line } from './lines/chiba_monorail_2';
import { shonanMonorailLine } from './lines/shonan_monorail';
import { newShuttleLine } from './lines/new_shuttle';
import { seasideLineLine } from './lines/seaside_line';
import { disneyResortLineLine } from './lines/disney_resort_line';
import { utsunomiyaLightRailLine } from './lines/utsunomiya_light_rail';
import { hokusoLine } from './lines/hokuso';
import { shibayamaLine } from './lines/shibayama';
import { chichibuLine } from './lines/chichibu';
import { kantoJosoLine } from './lines/kanto_joso';
import { kantoRyugasakiLine } from './lines/kanto_ryugasaki';
import { ryutetsuLine } from './lines/ryutetsu';
import { choshiLine } from './lines/choshi';
import { kominatoLine } from './lines/kominato';
import { isumiLine } from './lines/isumi';
import { yamamanYukarigaokaLine } from './lines/yamaman_yukarigaoka';
import { enodenLine } from './lines/enoden';
import { hakoneTozanLine } from './lines/hakone_tozan';
import { hakoneCableLine } from './lines/hakone_cable';
import { izuhakoneSunzuLine } from './lines/izuhakone_sunzu';
import { izuhakoneDaiyuzanLine } from './lines/izuhakone_daiyuzan';
import { wataraseKeikokuLine } from './lines/watarase_keikoku';
import { joshinLine } from './lines/joshin';
import { jomoLine } from './lines/jomo';
import { mokaLine } from './lines/moka';
import { kashimaRinkaiLine } from './lines/kashima_rinkai';
import { hitachinakaLine } from './lines/hitachinaka';
import { tsukubaCableLine } from './lines/tsukuba_cable';
import { takaoCableLine } from './lines/takao_cable';
import { mitakeCableLine } from './lines/mitake_cable';
import { oyamaCableLine } from './lines/oyama_cable';
import { fujikyuLine } from './lines/fujikyu';
import { izukyuLine } from './lines/izukyu';
import { jukkokuCableLine } from './lines/jukkoku_cable';
import { hokuhokuLine } from './lines/hokuhoku';
import { myokoHaneumaLine } from './lines/echigo_tokimeki_myoko_haneuma';
import { nihonkaiHisuiLine } from './lines/echigo_tokimeki_nihonkai_hisui';
import { shinanoLine } from './lines/shinano_shinano';
import { kitaShinanoLine } from './lines/shinano_kita_shinano';
import { naganoDentetsuLine } from './lines/nagano_dentetsu';
import { alpicoKamikochiLine } from './lines/alpico_kamikochi';
import { uedaBesshoLine } from './lines/ueda_bessho';
import { sendaiAirportLine } from './lines/sendai_airport';
import { sendaiSubwayNambokuLine } from './lines/sendai_subway_namboku';
import { sendaiSubwayTozaiLine } from './lines/sendai_subway_tozai';
import { abukumaExpressLine } from './lines/abukuma_express';
import { fukushimaIizakaLine } from './lines/fukushima_iizaka';
import { yamagataFlowerNagaiLine } from './lines/yamagata_flower_nagai';
import { yaganLine } from './lines/yagan';
import { aizuLine } from './lines/aizu';
import { sanrikuRiasLine } from './lines/sanriku_rias';
import { igrIwateGingaLine } from './lines/igr_iwate_ginga';
import { aoimoriLine } from './lines/aoimori';
import { yuriKogenLine } from './lines/yuri_kogen';
import { akitaNairikuLine } from './lines/akita_nairiku';
import { konanKonanLine } from './lines/konan_konan';
import { konanOwaniLine } from './lines/konan_owani';
import { tsugaruRailwayLine } from './lines/tsugaru_railway';
import { seikanTunnelCableLine } from './lines/seikan_tunnel_cable';
import { hapiLineFukuiLine } from './lines/hapi_line_fukui';
import { irIshikawaLine } from './lines/ir_ishikawa';
import { ainokazeToyamaLine } from './lines/ainokaze_toyama';
import { notoNanaoLine } from './lines/noto_nanao';
import { toyamaChitetsuFujikoshiKamidakiLine } from './lines/toyama_chitetsu_fujikoshi_kamidaki';
import { toyamaChitetsuLoopLine } from './lines/toyama_chitetsu_loop';
import { toyamaChitetsuMainLine } from './lines/toyama_chitetsu_main';
import { toyamaChitetsuTateyamaLine } from './lines/toyama_chitetsu_tateyama';
import { toyamaChitetsuToyamakoLine } from './lines/toyama_chitetsu_toyamako';
import { toyamaChitetsuTramLine } from './lines/toyama_chitetsu_tram';
import { manyosenLine } from './lines/manyosen';
import { kurobeGorgeLine } from './lines/kurobe_gorge';
import { kurobeCableLine } from './lines/kurobe_cable';
import { tateyamaCableLine } from './lines/tateyama_cable';
import { hokutetsuAsanogawaLine } from './lines/hokutetsu_asanogawa';
import { hokutetsuIshikawaLine } from './lines/hokutetsu_ishikawa';
import { echizenKatsuyamaEiheijiLine } from './lines/echizen_katsuyama_eiheiji';
import { echizenMikuniAwaraLine } from './lines/echizen_mikuni_awara';
import { fukuiFukubuLine } from './lines/fukui_fukubu';
import { meitetsuAirportLine } from './lines/meitetsu_airport';
import { meitetsuBisaiLine } from './lines/meitetsu_bisai';
import { meitetsuChikkoLine } from './lines/meitetsu_chikko';
import { meitetsuChitaNewLine } from './lines/meitetsu_chita_new';
import { meitetsuGamagoriLine } from './lines/meitetsu_gamagori';
import { meitetsuHashimaLine } from './lines/meitetsu_hashima';
import { meitetsuHiromiLine } from './lines/meitetsu_hiromi';
import { meitetsuInuyamaLine } from './lines/meitetsu_inuyama';
import { meitetsuKakamigaharaLine } from './lines/meitetsu_kakamigahara';
import { meitetsuKomakiLine } from './lines/meitetsu_komaki';
import { meitetsuKowaLine } from './lines/meitetsu_kowa';
import { meitetsuMikawaUmiLine } from './lines/meitetsu_mikawa_umi';
import { meitetsuMikawaYamaLine } from './lines/meitetsu_mikawa_yama';
import { meitetsuNagoyaLine } from './lines/meitetsu_nagoya';
import { meitetsuNishioLine } from './lines/meitetsu_nishio';
import { meitetsuSetoLine } from './lines/meitetsu_seto';
import { meitetsuTakehanaLine } from './lines/meitetsu_takehana';
import { meitetsuTokonameLine } from './lines/meitetsu_tokoname';
import { meitetsuToyokawaLine } from './lines/meitetsu_toyokawa';
import { meitetsuToyotaLine } from './lines/meitetsu_toyota';
import { meitetsuTsushimaLine } from './lines/meitetsu_tsushima';
import { nagoyaHigashiyamaLine } from './lines/nagoya_higashiyama';
import { nagoyaKamiiidaLine } from './lines/nagoya_kamiiida';
import { nagoyaMeijoLine } from './lines/nagoya_meijo';
import { nagoyaMeikoLine } from './lines/nagoya_meiko';
import { nagoyaSakuradoriLine } from './lines/nagoya_sakuradori';
import { nagoyaTsurumaiLine } from './lines/nagoya_tsurumai';
import { aonamiLine } from './lines/aonami';
import { linimoLine } from './lines/linimo';
import { yutoritoLine } from './lines/yutorito';
import { aichiLoopLine } from './lines/aichi_loop';
import { toyotetsuAtsumiLine } from './lines/toyotetsu_atsumi';
import { toyotetsuAzumadaLine } from './lines/toyotetsu_azumada';
import { gakunanLine } from './lines/gakunan';
import { shizutetsuLine } from './lines/shizutetsu';
import { oigawaIkawaLine } from './lines/oigawa_ikawa';
import { oigawaMainLine } from './lines/oigawa_main';
import { entetsuLine } from './lines/entetsu';
import { tenhamaLine } from './lines/tenhama';
import { akechiLine } from './lines/akechi';
import { nagaragawaLine } from './lines/nagaragawa';
import { tarumiLine } from './lines/tarumi';
import { yoroLine } from './lines/yoro';
import { iseRailwayLine } from './lines/ise_railway';
import { sangiHokuseiLine } from './lines/sangi_hokusei';
import { sangiSangiLine } from './lines/sangi_sangi';
import { asunarouHachiojiLine } from './lines/asunarou_hachioji';
import { asunarouUtsubeLine } from './lines/asunarou_utsube';
import { igaRailwayLine } from './lines/iga_railway';
import { kintetsuDomyojiLine } from './lines/kintetsu_domyoji';
import { kintetsuGoseLine } from './lines/kintetsu_gose';
import { kintetsuIkomaLine } from './lines/kintetsu_ikoma';
import { kintetsuIkomaCableLine } from './lines/kintetsu_ikoma_cable';
import { kintetsuKashiharaLine } from './lines/kintetsu_kashihara';
import { kintetsuKeihannaLine } from './lines/kintetsu_keihanna';
import { kintetsuKyotoLine } from './lines/kintetsu_kyoto';
import { kintetsuMinamiOsakaLine } from './lines/kintetsu_minami_osaka';
import { kintetsuNaganoLine } from './lines/kintetsu_nagano';
import { kintetsuNagoyaLine } from './lines/kintetsu_nagoya';
import { kintetsuNambaLine } from './lines/kintetsu_namba';
import { kintetsuNaraLine } from './lines/kintetsu_nara';
import { kintetsuNishishigiCableLine } from './lines/kintetsu_nishishigi_cable';
import { kintetsuOsakaLine } from './lines/kintetsu_osaka';
import { kintetsuShigiLine } from './lines/kintetsu_shigi';
import { kintetsuShimaLine } from './lines/kintetsu_shima';
import { kintetsuSuzukaLine } from './lines/kintetsu_suzuka';
import { kintetsuTawaramotoLine } from './lines/kintetsu_tawaramoto';
import { kintetsuTenriLine } from './lines/kintetsu_tenri';
import { kintetsuTobaLine } from './lines/kintetsu_toba';
import { kintetsuYamadaLine } from './lines/kintetsu_yamada';
import { kintetsuYoshinoLine } from './lines/kintetsu_yoshino';
import { kintetsuYunoyamaLine } from './lines/kintetsu_yunoyama';
import { hankyuArashiyamaLine } from './lines/hankyu_arashiyama';
import { hankyuImazuNorthLine } from './lines/hankyu_imazu_north';
import { hankyuImazuSouthLine } from './lines/hankyu_imazu_south';
import { hankyuItamiLine } from './lines/hankyu_itami';
import { hankyuKobeLine } from './lines/hankyu_kobe';
import { hankyuKobeKosokuLine } from './lines/hankyu_kobe_kosoku';
import { hankyuKoyoLine } from './lines/hankyu_koyo';
import { hankyuKyotoLine } from './lines/hankyu_kyoto';
import { hankyuMinooLine } from './lines/hankyu_minoo';
import { hankyuSenriLine } from './lines/hankyu_senri';
import { hankyuTakarazukaLine } from './lines/hankyu_takarazuka';
import { hanshinKobeKosokuLine } from './lines/hanshin_kobe_kosoku';
import { hanshinMainLine } from './lines/hanshin_main';
import { hanshinMukogawaLine } from './lines/hanshin_mukogawa';
import { hanshinNambaLine } from './lines/hanshin_namba';
import { keihanCableLine } from './lines/keihan_cable';
import { keihanIshiyamaSakamotoLine } from './lines/keihan_ishiyama_sakamoto';
import { keihanKatanoLine } from './lines/keihan_katano';
import { keihanKeishinLine } from './lines/keihan_keishin';
import { keihanMainLine } from './lines/keihan_main';
import { keihanNakanoshimaLine } from './lines/keihan_nakanoshima';
import { keihanOtoLine } from './lines/keihan_oto';
import { keihanUjiLine } from './lines/keihan_uji';
import { nankaiAirportLine } from './lines/nankai_airport';
import { nankaiCableLine } from './lines/nankai_cable';
import { nankaiKadaLine } from './lines/nankai_kada';
import { nankaiKoyaLine } from './lines/nankai_koya';
import { nankaiMainLine } from './lines/nankai_main';
import { nankaiSembokuLine } from './lines/nankai_semboku';
import { nankaiShiomibashiLine } from './lines/nankai_shiomibashi';
import { nankaiTakashinohamaLine } from './lines/nankai_takashinohama';
import { nankaiTanagawaLine } from './lines/nankai_tanagawa';
import { nankaiWakayamakoLine } from './lines/nankai_wakayamako';
import { osakaMetroChuoLine } from './lines/osaka_metro_chuo';
import { osakaMetroImazatosujiLine } from './lines/osaka_metro_imazatosuji';
import { osakaMetroMidosujiLine } from './lines/osaka_metro_midosuji';
import { osakaMetroNagahoriLine } from './lines/osaka_metro_nagahori';
import { osakaMetroNankoLine } from './lines/osaka_metro_nanko';
import { osakaMetroSakaisujiLine } from './lines/osaka_metro_sakaisuji';
import { osakaMetroSennichimaeLine } from './lines/osaka_metro_sennichimae';
import { osakaMetroTanimachiLine } from './lines/osaka_metro_tanimachi';
import { osakaMetroYotsubashiLine } from './lines/osaka_metro_yotsubashi';
import { kyotoKarasumaLine } from './lines/kyoto_karasuma';
import { kyotoTozaiLine } from './lines/kyoto_tozai';
import { kobeHokushinLine } from './lines/kobe_hokushin';
import { kobeKaiganLine } from './lines/kobe_kaigan';
import { kobeSeishinYamateLine } from './lines/kobe_seishin_yamate';
import { kitaOsakaKyukoLine } from './lines/kita_osaka_kyuko';
import { osakaMonorailMainLine } from './lines/osaka_monorail_main';
import { osakaMonorailSaitoLine } from './lines/osaka_monorail_saito';
import { kobePortlinerLine } from './lines/kobe_portliner';
import { kobeRokkoLinerLine } from './lines/kobe_rokko_liner';
import { hankaiHankaiLine } from './lines/hankai_hankai';
import { hankaiUemachiLine } from './lines/hankai_uemachi';
import { mizumaLine } from './lines/mizuma';
import { sanyoAboshiLine } from './lines/sanyo_aboshi';
import { sanyoMainLine } from './lines/sanyo_main';
import { shintetsuAoLine } from './lines/shintetsu_ao';
import { shintetsuArimaLine } from './lines/shintetsu_arima';
import { shintetsuKobeKosokuLine } from './lines/shintetsu_kobe_kosoku';
import { shintetsuKoentoshiLine } from './lines/shintetsu_koentoshi';
import { shintetsuSandaLine } from './lines/shintetsu_sanda';
import { nosedenMyokenLine } from './lines/noseden_myoken';
import { nosedenNisseiLine } from './lines/noseden_nissei';
import { hojoRailwayLine } from './lines/hojo_railway';
import { keifukuEizanCableLine } from './lines/keifuku_eizan_cable';
import { randenArashiyamaLine } from './lines/randen_arashiyama';
import { randenKitanoLine } from './lines/randen_kitano';
import { eidenEizanLine } from './lines/eiden_eizan';
import { eidenKuramaLine } from './lines/eiden_kurama';
import { saganoScenicLine } from './lines/sagano_scenic';
import { tantetsuMiyafukuLine } from './lines/tantetsu_miyafuku';
import { tantetsuMiyamaiLine } from './lines/tantetsu_miyamai';
import { tantetsuMiyatoyoLine } from './lines/tantetsu_miyatoyo';
import { ohmiMainLine } from './lines/ohmi_main';
import { ohmiTagaLine } from './lines/ohmi_taga';
import { ohmiYokaichiLine } from './lines/ohmi_yokaichi';
import { shigarakiLine } from './lines/shigaraki';
import { wakayamaKishigawaLine } from './lines/wakayama_kishigawa';
import { kishuRailwayLine } from './lines/kishu_railway';
import { hieizanCableLine } from './lines/hieizan_cable';
import { kuramaCableLine } from './lines/kurama_cable';
import { amanohashidateCableLine } from './lines/amanohashidate_cable';
import { rokkoCableLine } from './lines/rokko_cable';
import { mayaCableLine } from './lines/maya_cable';
import { chizuExpressLine } from './lines/chizu_express';
import { wakasaRailwayLine } from './lines/wakasa_railway';
import { ichibataKitaMatsueLine } from './lines/ichibata_kita_matsue';
import { ichibataTaishaLine } from './lines/ichibata_taisha';
import { okadenHigashiyamaLine } from './lines/okaden_higashiyama';
import { okadenSeikibashiLine } from './lines/okaden_seikibashi';
import { mizushimaRinkaiLine } from './lines/mizushima_rinkai';
import { ibaraRailwayLine } from './lines/ibara_railway';
import { hiroden1Line } from './lines/hiroden_1';
import { hiroden2Line } from './lines/hiroden_2';
import { hiroden3Line } from './lines/hiroden_3';
import { hiroden5Line } from './lines/hiroden_5';
import { hiroden6Line } from './lines/hiroden_6';
import { hiroden7Line } from './lines/hiroden_7';
import { hiroden8Line } from './lines/hiroden_8';
import { hiroden9Line } from './lines/hiroden_9';
import { astramLineLine } from './lines/astram_line';
import { nishikigawaLine } from './lines/nishikigawa';



// 登録路線マップ（新幹線・主要幹線・都市圏路線・ローカル線の自然な順序）
export const LINES_REGISTRY: Record<string, LineDefinition> = {
  // === 新幹線 ===
  jr_tokaido_shinkansen: tokaidoShinkansenLine,
  jr_sanyo_shinkansen: sanyoShinkansenLine,
  jr_tohoku_shinkansen: tohokuShinkansenLine,
  jr_hokkaido_shinkansen: jrHokkaidoShinkansenLine,
  jr_joetsu_shinkansen: joetsuShinkansenLine,
  jr_hokuriku_shinkansen: hokurikuShinkansenLine,
  jr_yamagata_shinkansen: yamagataShinkansenLine,
  jr_akita_shinkansen: akitaShinkansenLine,

  // === JR東日本 ===
  jr_yamanote: yamanoteLine,
  jr_keihin_tohoku_negishi: keihinTohokuNegishiLine,
  jr_ueno_tokyo: uenoTokyoLine,
  jr_shonan_shinjuku: shonanShinjukuLine,
  jr_tokaido: tokaidoLine,
  jr_yokosuka: yokosukaLine,
  jr_chuo: chuoLine,
  jr_chuo_sobu_local: chuoSobuLocalLine,
  jr_sobu_rapid: sobuRapidLine,
  jr_utsunomiya: utsunomiyaLine,
  jr_takasaki: takasakiLine,
  jr_joban_rapid: jobanRapidLine,
  jr_joban_local: jobanLocalLine,
  jr_saikyo: saikyoLine,
  jr_musashino: musashinoLine,
  jr_keiyo: keiyoLine,
  jr_yokohama: yokohamaLine,
  jr_nambu: nambuLine,
  jr_tsurumi: tsurumiLine,
  jr_sotetsu_jr_direct: sotetsuJrDirectLine,
  jr_kawagoe: kawagoeLine,
  jr_hachiko: hachikoLine,
  jr_ome: omeLine,
  jr_itsukaichi: itsukaichiLine,
  jr_sobu_main: sobuMainLine,
  jr_narita: naritaLine,
  jr_sotobo: sotoboLine,
  jr_uchibo: uchiboLine,
  jr_togane: toganeLine,
  jr_kururi: kururiLine,
  jr_ryomo: ryomoLine,
  jr_agatsuma: jrAgatsumaLine,
  jr_karasuyama: jrKarasuyamaLine,
  jr_nikko: jrNikkoLine,
  jr_mito: jrMitoLine,
  jr_suigun: jrSuigunLine,
  jr_kashima: jrKashimaLine,
  jr_ito: itoLine,
  jr_chuo_main: chuoMainLine,
  jr_chuo_tatsuno: jrChuoTatsunoLine,
  jr_shinonoi: shinonoiLine,
  jr_oito_east: oitoEastLine,
  jr_koumi: jrKoumiLine,
  jr_iiyama: jrIiyamaLine,
  jr_joetsu: joetsuLine,
  jr_shinetsu_takasaki_yokokawa: shinetsuTakasakiYokokawaLine,
  jr_shinetsu_naoetsu_niigata: shinetsuNaoetsuNiigataLine,
  jr_echigo: jrEchigoLine,
  jr_yahiko: jrYahikoLine,
  jr_hakushin: hakushinLine,
  jr_uetsu_main: uetsuMainLine,
  jr_joban_toride_iwaki: jobanTorideIwakiLine,
  jr_joban_iwaki_sendai: jobanIwakiSendaiLine,
  jr_tohoku_kuroiso_fukushima: tohokuKuroisoFukushimaLine,
  jr_tohoku_fukushima_sendai: tohokuFukushimaSendaiLine,
  jr_tohoku_sendai_ichinoseki: tohokuSendaiIchinosekiLine,
  jr_tohoku_rifu: tohokuRifuLine,
  jr_tohoku_ichinoseki_morioka: tohokuIchinosekiMoriokaLine,
  jr_senzan: senzanLine,
  jr_senseki: sensekiLine,
  jr_senseki_tohoku: sensekiTohokuLine,
  jr_ishinomaki: ishinomakiLine,
  jr_ou_fukushima_shinjo: ouFukushimaShinjoLine,
  jr_ou_shinjo_omagari: ouShinjoOmagariLine,
  jr_ou_omagari_akita: ouOmagariAkitaLine,
  jr_ou_akita_aomori: ouAkitaAomoriLine,
  jr_tazawako: tazawakoLine,
  jr_kitakami: kitakamiLine,
  jr_kamaishi: kamaishiLine,
  jr_yamada: yamadaLine,
  jr_hachinohe: hachinoheLine,
  jr_hanawa: hanawaLine,
  jr_ominato: ominatoLine,
  jr_tsugaru: tsugaruLine,
  jr_gono: gonoLine,
  jr_oga: ogaLine,
  jr_banetsu_east: banetsuEastLine,
  jr_banetsu_west: banetsuWestLine,
  jr_tadami: tadamiLine,
  jr_yonesaka: yonesakaLine,
  jr_aterazawa: aterazawaLine,
  jr_rikuu_east: rikuuEastLine,
  jr_rikuu_west: rikuuWestLine,
  jr_kesennuma: kesennumaLine,
  jr_kesennuma_brt: kesennumaBrtLine,
  jr_ofunato: ofunatoLine,
  jr_ofunato_brt: ofunatoBrtLine,
  jr_gala_yuzawa: jrGalaYuzawaLine,

  // === JR東海 ===
  jr_tokaido_atami_toyohashi: tokaidoAtamiToyohashiLine,
  jr_tokaido_toyohashi_maibara: tokaidoToyohashiMaibaraLine,
  jr_tokaido_minoakasaka: tokaidoMinoakasakaLine,
  jr_gotemba: gotembaLine,
  jr_minobu: jrMinobuLine,
  jr_iida: jrIidaLine,
  jr_chuo_west: jrChuoWestLine,
  jr_taita: jrTaitaLine,
  jr_takayama: jrTakayamaLine,
  jr_kansai_nagoya_kameyama: jrKansaiNagoyaKameyamaLine,
  jr_taketoyo: jrTaketoyoLine,
  jr_kisei_kameyama_shingu: jrKiseiKameyamaShinguLine,
  jr_meisho: jrMeishoLine,
  jr_sangu: jrSanguLine,

  // === JR西日本 ===
  jr_biwako: jrBiwakoLine,
  jr_kyoto: jrKyotoLine,
  jr_kobe: jrKobeLine,
  jr_sanyo_himeji_kamigori: jrSanyoHimejiKamigoriLine,
  jr_ako: jrAkoLine,
  jr_osaka_loop: jrOsakaLoopLine,
  jr_yumesaki: jrYumesakiLine,
  jr_tozai: jrTozaiLine,
  jr_gakken_toshi: jrGakkenToshiLine,
  jr_takarazuka: jrTakarazukaLine,
  jr_fukuchiyama_north: jrFukuchiyamaNorthLine,
  jr_osaka_higashi: jrOsakaHigashiLine,
  jr_yamatoji: jrYamatojiLine,
  jr_nara: jrNaraLine,
  jr_sakurai: jrSakuraiLine,
  jr_wakayama: jrWakayamaLine,
  jr_hanwa: jrHanwaLine,
  jr_kansai_airport: jrKansaiAirportLine,
  jr_kinokuni: jrKinokuniLine,
  jr_kosei: jrKoseiLine,
  jr_kusatsu: jrKusatsuLine,
  jr_hokuriku_maibara_tsuruga: jrHokurikuMaibaraTsurugaLine,
  jr_sagano: jrSaganoLine,
  jr_sanin_sonobe_kinosaki: jrSaninSonobeKinosakiLine,
  jr_maizuru: jrMaizuruLine,
  jr_obama: jrObamaLine,
  jr_kakogawa: jrKakogawaLine,
  jr_bantan: jrBantanLine,
  jr_kishin: jrKishinLine,
  jr_wadamisaki: jrWadamisakiLine,
  jr_kansai_kameyama_kamo: jrKansaiKameyamaKamoLine,
  jr_oito_west: oitoWestLine,
  jr_hanwa_hagoromo: jrHanwaHagoromoLine,
  jr_etsumi_hoku: jrEtsumiHokuLine,
  jr_himi: jrHimiLine,
  jr_johana: jrJohanaLine,
  jr_nanao: jrNanaoLine,
  jr_fukuen: jrFukuenLine,
  jr_gantoku: jrGantokuLine,
  jr_geibi: jrGeibiLine,
  jr_hakubi: jrHakubiLine,
  jr_inbi: jrInbiLine,
  jr_kabe: jrKabeLine,
  jr_kibi: jrKibiLine,
  jr_kishin_west: jrKishinWestLine,
  jr_kisuki: jrKisukiLine,
  jr_kure: jrKureLine,
  jr_mine: jrMineLine,
  jr_onoda: jrOnodaLine,
  jr_sakai: jrSakaiLine,
  jr_sanin_izumoshi_masuda: jrSaninIzumoshiMasudaLine,
  jr_sanin_kinosaki_tottori: jrSaninKinosakiTottoriLine,
  jr_sanin_masuda_shimonoseki: jrSaninMasudaShimonosekiLine,
  jr_sanin_senzaki: jrSaninSenzakiLine,
  jr_sanin_tottori_yonago: jrSaninTottoriYonagoLine,
  jr_sanin_yonago_izumoshi: jrSaninYonagoIzumoshiLine,
  jr_sanyo_itozaki_iwakuni: jrSanyoItozakiIwakuniLine,
  jr_sanyo_iwakuni_shimonoseki: jrSanyoIwakuniShimonosekiLine,
  jr_sanyo_kamigori_okayama: jrSanyoKamigoriOkayamaLine,
  jr_sanyo_okayama_itozaki: jrSanyoOkayamaItozakiLine,
  jr_seto_ohashi: jrSetoOhashiLine,
  jr_tsuyama: jrTsuyamaLine,
  jr_ube: jrUbeLine,
  jr_uno: jrUnoLine,
  jr_yamaguchi: jrYamaguchiLine,

  // === JR東海交通事業 ===
  tkj_johoku: tkjJohokuLine,

  // === 東京メトロ ===
  tokyo_metro_ginza: ginzaLine,
  tokyo_metro_marunouchi: marunouchiLine,
  tokyo_metro_hibiya: hibiyaLine,
  tokyo_metro_tozai: tozaiLine,
  tokyo_metro_chiyoda: chiyodaLine,
  tokyo_metro_yurakucho: yurakuchoLine,
  tokyo_metro_hanzomon: hanzomonLine,
  tokyo_metro_namboku: nambokuLine,
  tokyo_metro_fukutoshin: fukutoshinLine,

  // === 東京都交通局 ===
  toei_asakusa: toeiAsakusaLine,
  toei_mita: toeiMitaLine,
  toei_shinjuku: toeiShinjukuLine,
  toei_oedo: toeiOedoLine,
  toei_arakawa: toeiArakawaLine,
  toei_nippori_toneri: toeiNipporiToneriLine,

  // === 東武鉄道 ===
  tobu_skytree: tobuSkytreeLine,
  tobu_isesaki: tobuIsesakiLine,
  tobu_kameido: tobuKameidoLine,
  tobu_daishi: tobuDaishiLine,
  tobu_sano: tobuSanoLine,
  tobu_koizumi: tobuKoizumiLine,
  tobu_kiryu: tobuKiryuLine,
  tobu_nikko: tobuNikkoLine,
  tobu_utsunomiya: tobuUtsunomiyaLine,
  tobu_kinugawa: tobuKinugawaLine,
  tobu_urban_park: tobuUrbanParkLine,
  tobu_tojo: tojoLine,
  tobu_ogose: ogoseLine,

  // === 西武鉄道 ===
  seibu_ikebukuro: seibuIkebukuroLine,
  seibu_yurakucho: seibuYurakuchoLine,
  seibu_toshima: seibuToshimaLine,
  seibu_sayama: seibuSayamaLine,
  seibu_shinjuku: seibuShinjukuLine,
  seibu_haijima: seibuHaijimaLine,
  seibu_tamako: seibuTamakoLine,
  seibu_kokubunji: seibuKokubunjiLine,
  seibu_seibuen: seibuSeibuenLine,
  seibu_tamagawa: seibuTamagawaLine,
  seibu_yamaguchi: seibuYamaguchiLine,

  // === 京王電鉄 ===
  keio_line: keioLineLine,
  keio_new: keioNewLine,
  keio_sagamihara: keioSagamiharaLine,
  keio_keibajo: keioKeibajoLine,
  keio_dobutsuen: keioDobutsuenLine,
  keio_takao: keioTakaoLine,
  keio_inokashira: keioInokashiraLine,

  // === 京成電鉄 ===
  keisei_main: keiseiMainLine,
  keisei_oshiage: keiseiOshiageLine,
  keisei_kanamachi: keiseiKanamachiLine,
  keisei_chiba: keiseiChibaLine,
  keisei_chihara: keiseiChiharaLine,
  keisei_higashi_narita: keiseiHigashiNaritaLine,
  keisei_narita_sky_access: keiseiNaritaSkyAccessLine,
  keisei_matsudo: keiseiMatsudoLine,

  // === 京浜急行電鉄 ===
  keikyu_main: keikyuMainLine,
  keikyu_airport: keikyuAirportLine,
  keikyu_daishi: keikyuDaishiLine,
  keikyu_zushi: keikyuZushiLine,
  keikyu_kurihama: keikyuKurihamaLine,

  // === 小田急電鉄 ===
  odakyu_odawara: odakyuOdawaraLine,
  odakyu_enoshima: odakyuEnoshimaLine,
  odakyu_tama: odakyuTamaLine,

  // === 東急電鉄 ===
  tokyu_toyoko: tokyuToyokoLine,
  tokyu_shin_yokohama: tokyuShinYokohamaLine,
  tokyu_meguro: tokyuMeguroLine,
  tokyu_denentoshi: tokyuDenentoshiLine,
  tokyu_oimachi: tokyuOimachiLine,
  tokyu_ikegami: tokyuIkegamiLine,
  tokyu_tamagawa: tokyuTamagawaLine,
  tokyu_setagaya: tokyuSetagayaLine,
  tokyu_kodomonokuni: tokyuKodomonokuniLine,

  // === 横浜高速鉄道 ===
  minatomirai: minatomiraiLine,

  // === 相模鉄道 ===
  sotetsu_shin_yokohama: sotetsuShinYokohamaLine,
  sotetsu_main: sotetsuMainLine,
  sotetsu_izumino: sotetsuIzuminoLine,

  // === 埼玉高速鉄道 ===
  saitama_rapid: saitamaRapidLine,

  // === 東葉高速鉄道 ===
  toyo_rapid: toyoRapidLine,

  // === 横浜市交通局 ===
  yokohama_blue: yokohamaBlueLine,
  yokohama_green: yokohamaGreenLine,

  // === 首都圏新都市鉄道 ===
  tsukuba_express: tsukubaExpressLine,

  // === 東京臨海高速鉄道 ===
  rinkai: rinkaiLine,

  // === 東京モノレール ===
  tokyo_monorail: tokyoMonorailLine,

  // === ゆりかもめ ===
  yurikamome: yurikamomeLine,

  // === 多摩都市モノレール ===
  tama_monorail: tamaMonorailLine,

  // === 千葉都市モノレール ===
  chiba_monorail_1: chibaMonorail1Line,
  chiba_monorail_2: chibaMonorail2Line,

  // === 湘南モノレール ===
  shonan_monorail: shonanMonorailLine,

  // === 埼玉新都市交通 ===
  new_shuttle: newShuttleLine,

  // === 横浜シーサイドライン ===
  seaside_line: seasideLineLine,

  // === 舞浜リゾートライン ===
  disney_resort_line: disneyResortLineLine,

  // === 宇都宮ライトレール ===
  utsunomiya_light_rail: utsunomiyaLightRailLine,

  // === 北総鉄道 ===
  hokuso: hokusoLine,

  // === 芝山鉄道 ===
  shibayama: shibayamaLine,

  // === 秩父鉄道 ===
  chichibu: chichibuLine,

  // === 関東鉄道 ===
  kanto_joso: kantoJosoLine,
  kanto_ryugasaki: kantoRyugasakiLine,

  // === 流鉄 ===
  ryutetsu: ryutetsuLine,

  // === 銚子電気鉄道 ===
  choshi: choshiLine,

  // === 小湊鉄道 ===
  kominato: kominatoLine,

  // === いすみ鉄道 ===
  isumi: isumiLine,

  // === 山万 ===
  yamaman_yukarigaoka: yamamanYukarigaokaLine,

  // === 江ノ島電鉄 ===
  enoden: enodenLine,

  // === 小田急箱根 ===
  hakone_tozan: hakoneTozanLine,
  hakone_cable: hakoneCableLine,

  // === 伊豆箱根鉄道 ===
  izuhakone_sunzu: izuhakoneSunzuLine,
  izuhakone_daiyuzan: izuhakoneDaiyuzanLine,

  // === わたらせ渓谷鐵道 ===
  watarase_keikoku: wataraseKeikokuLine,

  // === 上信電鉄 ===
  joshin: joshinLine,

  // === 上毛電気鉄道 ===
  jomo: jomoLine,

  // === 真岡鐵道 ===
  moka: mokaLine,

  // === 鹿島臨海鉄道 ===
  kashima_rinkai: kashimaRinkaiLine,

  // === ひたちなか海浜鉄道 ===
  hitachinaka: hitachinakaLine,

  // === 筑波観光鉄道 ===
  tsukuba_cable: tsukubaCableLine,

  // === 高尾登山電鉄 ===
  takao_cable: takaoCableLine,

  // === 御岳登山鉄道 ===
  mitake_cable: mitakeCableLine,

  // === 大山観光電鉄 ===
  oyama_cable: oyamaCableLine,

  // === 富士山麓電気鉄道 ===
  fujikyu: fujikyuLine,

  // === 伊豆急行 ===
  izukyu: izukyuLine,

  // === 十国峠 ===
  jukkoku_cable: jukkokuCableLine,

  // === 北越急行 ===
  hokuhoku: hokuhokuLine,

  // === えちごトキめき鉄道 ===
  echigo_tokimeki_myoko_haneuma: myokoHaneumaLine,
  echigo_tokimeki_nihonkai_hisui: nihonkaiHisuiLine,

  // === しなの鉄道 ===
  shinano_shinano: shinanoLine,
  shinano_kita_shinano: kitaShinanoLine,

  // === 長野電鉄 ===
  nagano_dentetsu: naganoDentetsuLine,

  // === アルピコ交通 ===
  alpico_kamikochi: alpicoKamikochiLine,

  // === 上田電鉄 ===
  ueda_bessho: uedaBesshoLine,

  // === 仙台空港鉄道 ===
  sendai_airport: sendaiAirportLine,

  // === 仙台市交通局 ===
  sendai_subway_namboku: sendaiSubwayNambokuLine,
  sendai_subway_tozai: sendaiSubwayTozaiLine,

  // === 阿武隈急行 ===
  abukuma_express: abukumaExpressLine,

  // === 福島交通 ===
  fukushima_iizaka: fukushimaIizakaLine,

  // === 山形鉄道 ===
  yamagata_flower_nagai: yamagataFlowerNagaiLine,

  // === 野岩鉄道 ===
  yagan: yaganLine,

  // === 会津鉄道 ===
  aizu: aizuLine,

  // === 三陸鉄道 ===
  sanriku_rias: sanrikuRiasLine,

  // === IGRいわて銀河鉄道 ===
  igr_iwate_ginga: igrIwateGingaLine,

  // === 青い森鉄道 ===
  aoimori: aoimoriLine,

  // === 由利高原鉄道 ===
  yuri_kogen: yuriKogenLine,

  // === 秋田内陸縦貫鉄道 ===
  akita_nairiku: akitaNairikuLine,

  // === 弘南鉄道 ===
  konan_konan: konanKonanLine,
  konan_owani: konanOwaniLine,

  // === 津軽鉄道 ===
  tsugaru_railway: tsugaruRailwayLine,

  // === 青函トンネル記念館 ===
  seikan_tunnel_cable: seikanTunnelCableLine,

  // === ハピラインふくい ===
  hapi_line_fukui: hapiLineFukuiLine,

  // === IRいしかわ鉄道 ===
  ir_ishikawa: irIshikawaLine,

  // === あいの風とやま鉄道 ===
  ainokaze_toyama: ainokazeToyamaLine,

  // === のと鉄道 ===
  noto_nanao: notoNanaoLine,

  // === 富山地方鉄道 ===
  toyama_chitetsu_fujikoshi_kamidaki: toyamaChitetsuFujikoshiKamidakiLine,
  toyama_chitetsu_loop: toyamaChitetsuLoopLine,
  toyama_chitetsu_main: toyamaChitetsuMainLine,
  toyama_chitetsu_tateyama: toyamaChitetsuTateyamaLine,
  toyama_chitetsu_toyamako: toyamaChitetsuToyamakoLine,
  toyama_chitetsu_tram: toyamaChitetsuTramLine,

  // === 万葉線 ===
  manyosen: manyosenLine,

  // === 黒部峡谷鉄道 ===
  kurobe_gorge: kurobeGorgeLine,

  // === 立山黒部貫光 ===
  kurobe_cable: kurobeCableLine,
  tateyama_cable: tateyamaCableLine,

  // === 北陸鉄道 ===
  hokutetsu_asanogawa: hokutetsuAsanogawaLine,
  hokutetsu_ishikawa: hokutetsuIshikawaLine,

  // === えちぜん鉄道 ===
  echizen_katsuyama_eiheiji: echizenKatsuyamaEiheijiLine,
  echizen_mikuni_awara: echizenMikuniAwaraLine,

  // === 福井鉄道 ===
  fukui_fukubu: fukuiFukubuLine,

  // === 名古屋鉄道 ===
  meitetsu_airport: meitetsuAirportLine,
  meitetsu_bisai: meitetsuBisaiLine,
  meitetsu_chikko: meitetsuChikkoLine,
  meitetsu_chita_new: meitetsuChitaNewLine,
  meitetsu_gamagori: meitetsuGamagoriLine,
  meitetsu_hashima: meitetsuHashimaLine,
  meitetsu_hiromi: meitetsuHiromiLine,
  meitetsu_inuyama: meitetsuInuyamaLine,
  meitetsu_kakamigahara: meitetsuKakamigaharaLine,
  meitetsu_komaki: meitetsuKomakiLine,
  meitetsu_kowa: meitetsuKowaLine,
  meitetsu_mikawa_umi: meitetsuMikawaUmiLine,
  meitetsu_mikawa_yama: meitetsuMikawaYamaLine,
  meitetsu_nagoya: meitetsuNagoyaLine,
  meitetsu_nishio: meitetsuNishioLine,
  meitetsu_seto: meitetsuSetoLine,
  meitetsu_takehana: meitetsuTakehanaLine,
  meitetsu_tokoname: meitetsuTokonameLine,
  meitetsu_toyokawa: meitetsuToyokawaLine,
  meitetsu_toyota: meitetsuToyotaLine,
  meitetsu_tsushima: meitetsuTsushimaLine,

  // === 名古屋市交通局 ===
  nagoya_higashiyama: nagoyaHigashiyamaLine,
  nagoya_kamiiida: nagoyaKamiiidaLine,
  nagoya_meijo: nagoyaMeijoLine,
  nagoya_meiko: nagoyaMeikoLine,
  nagoya_sakuradori: nagoyaSakuradoriLine,
  nagoya_tsurumai: nagoyaTsurumaiLine,

  // === 名古屋臨海高速鉄道 ===
  aonami: aonamiLine,

  // === 愛知高速交通 ===
  linimo: linimoLine,

  // === 名古屋ガイドウェイバス ===
  yutorito: yutoritoLine,

  // === 愛知環状鉄道 ===
  aichi_loop: aichiLoopLine,

  // === 豊橋鉄道 ===
  toyotetsu_atsumi: toyotetsuAtsumiLine,
  toyotetsu_azumada: toyotetsuAzumadaLine,

  // === 岳南電車 ===
  gakunan: gakunanLine,

  // === 静岡鉄道 ===
  shizutetsu: shizutetsuLine,

  // === 大井川鐵道 ===
  oigawa_ikawa: oigawaIkawaLine,
  oigawa_main: oigawaMainLine,

  // === 遠州鉄道 ===
  entetsu: entetsuLine,

  // === 天竜浜名湖鉄道 ===
  tenhama: tenhamaLine,

  // === 明知鉄道 ===
  akechi: akechiLine,

  // === 長良川鉄道 ===
  nagaragawa: nagaragawaLine,

  // === 樽見鉄道 ===
  tarumi: tarumiLine,

  // === 養老鉄道 ===
  yoro: yoroLine,

  // === 伊勢鉄道 ===
  ise_railway: iseRailwayLine,

  // === 三岐鉄道 ===
  sangi_hokusei: sangiHokuseiLine,
  sangi_sangi: sangiSangiLine,

  // === 四日市あすなろう鉄道 ===
  asunarou_hachioji: asunarouHachiojiLine,
  asunarou_utsube: asunarouUtsubeLine,

  // === 伊賀鉄道 ===
  iga_railway: igaRailwayLine,

  // === 近畿日本鉄道 ===
  kintetsu_domyoji: kintetsuDomyojiLine,
  kintetsu_gose: kintetsuGoseLine,
  kintetsu_ikoma: kintetsuIkomaLine,
  kintetsu_ikoma_cable: kintetsuIkomaCableLine,
  kintetsu_kashihara: kintetsuKashiharaLine,
  kintetsu_keihanna: kintetsuKeihannaLine,
  kintetsu_kyoto: kintetsuKyotoLine,
  kintetsu_minami_osaka: kintetsuMinamiOsakaLine,
  kintetsu_nagano: kintetsuNaganoLine,
  kintetsu_nagoya: kintetsuNagoyaLine,
  kintetsu_namba: kintetsuNambaLine,
  kintetsu_nara: kintetsuNaraLine,
  kintetsu_nishishigi_cable: kintetsuNishishigiCableLine,
  kintetsu_osaka: kintetsuOsakaLine,
  kintetsu_shigi: kintetsuShigiLine,
  kintetsu_shima: kintetsuShimaLine,
  kintetsu_suzuka: kintetsuSuzukaLine,
  kintetsu_tawaramoto: kintetsuTawaramotoLine,
  kintetsu_tenri: kintetsuTenriLine,
  kintetsu_toba: kintetsuTobaLine,
  kintetsu_yamada: kintetsuYamadaLine,
  kintetsu_yoshino: kintetsuYoshinoLine,
  kintetsu_yunoyama: kintetsuYunoyamaLine,

  // === 阪急電鉄 ===
  hankyu_arashiyama: hankyuArashiyamaLine,
  hankyu_imazu_north: hankyuImazuNorthLine,
  hankyu_imazu_south: hankyuImazuSouthLine,
  hankyu_itami: hankyuItamiLine,
  hankyu_kobe: hankyuKobeLine,
  hankyu_kobe_kosoku: hankyuKobeKosokuLine,
  hankyu_koyo: hankyuKoyoLine,
  hankyu_kyoto: hankyuKyotoLine,
  hankyu_minoo: hankyuMinooLine,
  hankyu_senri: hankyuSenriLine,
  hankyu_takarazuka: hankyuTakarazukaLine,

  // === 阪神電気鉄道 ===
  hanshin_kobe_kosoku: hanshinKobeKosokuLine,
  hanshin_main: hanshinMainLine,
  hanshin_mukogawa: hanshinMukogawaLine,
  hanshin_namba: hanshinNambaLine,

  // === 京阪電気鉄道 ===
  keihan_cable: keihanCableLine,
  keihan_ishiyama_sakamoto: keihanIshiyamaSakamotoLine,
  keihan_katano: keihanKatanoLine,
  keihan_keishin: keihanKeishinLine,
  keihan_main: keihanMainLine,
  keihan_nakanoshima: keihanNakanoshimaLine,
  keihan_oto: keihanOtoLine,
  keihan_uji: keihanUjiLine,

  // === 南海電気鉄道 ===
  nankai_airport: nankaiAirportLine,
  nankai_cable: nankaiCableLine,
  nankai_kada: nankaiKadaLine,
  nankai_koya: nankaiKoyaLine,
  nankai_main: nankaiMainLine,
  nankai_semboku: nankaiSembokuLine,
  nankai_shiomibashi: nankaiShiomibashiLine,
  nankai_takashinohama: nankaiTakashinohamaLine,
  nankai_tanagawa: nankaiTanagawaLine,
  nankai_wakayamako: nankaiWakayamakoLine,

  // === Osaka Metro ===
  osaka_metro_chuo: osakaMetroChuoLine,
  osaka_metro_imazatosuji: osakaMetroImazatosujiLine,
  osaka_metro_midosuji: osakaMetroMidosujiLine,
  osaka_metro_nagahori: osakaMetroNagahoriLine,
  osaka_metro_nanko: osakaMetroNankoLine,
  osaka_metro_sakaisuji: osakaMetroSakaisujiLine,
  osaka_metro_sennichimae: osakaMetroSennichimaeLine,
  osaka_metro_tanimachi: osakaMetroTanimachiLine,
  osaka_metro_yotsubashi: osakaMetroYotsubashiLine,

  // === 京都市交通局 ===
  kyoto_karasuma: kyotoKarasumaLine,
  kyoto_tozai: kyotoTozaiLine,

  // === 神戸市交通局 ===
  kobe_hokushin: kobeHokushinLine,
  kobe_kaigan: kobeKaiganLine,
  kobe_seishin_yamate: kobeSeishinYamateLine,

  // === 北大阪急行電鉄 ===
  kita_osaka_kyuko: kitaOsakaKyukoLine,

  // === 大阪モノレール ===
  osaka_monorail_main: osakaMonorailMainLine,
  osaka_monorail_saito: osakaMonorailSaitoLine,

  // === 神戸新交通 ===
  kobe_portliner: kobePortlinerLine,
  kobe_rokko_liner: kobeRokkoLinerLine,

  // === 阪堺電気軌道 ===
  hankai_hankai: hankaiHankaiLine,
  hankai_uemachi: hankaiUemachiLine,

  // === 水間鉄道 ===
  mizuma: mizumaLine,

  // === 山陽電気鉄道 ===
  sanyo_aboshi: sanyoAboshiLine,
  sanyo_main: sanyoMainLine,

  // === 神戸電鉄 ===
  shintetsu_ao: shintetsuAoLine,
  shintetsu_arima: shintetsuArimaLine,
  shintetsu_kobe_kosoku: shintetsuKobeKosokuLine,
  shintetsu_koentoshi: shintetsuKoentoshiLine,
  shintetsu_sanda: shintetsuSandaLine,

  // === 能勢電鉄 ===
  noseden_myoken: nosedenMyokenLine,
  noseden_nissei: nosedenNisseiLine,

  // === 北条鉄道 ===
  hojo_railway: hojoRailwayLine,

  // === 京福電気鉄道 ===
  keifuku_eizan_cable: keifukuEizanCableLine,
  randen_arashiyama: randenArashiyamaLine,
  randen_kitano: randenKitanoLine,

  // === 叡山電鉄 ===
  eiden_eizan: eidenEizanLine,
  eiden_kurama: eidenKuramaLine,

  // === 嵯峨野観光鉄道 ===
  sagano_scenic: saganoScenicLine,

  // === 京都丹後鉄道 ===
  tantetsu_miyafuku: tantetsuMiyafukuLine,
  tantetsu_miyamai: tantetsuMiyamaiLine,
  tantetsu_miyatoyo: tantetsuMiyatoyoLine,

  // === 近江鉄道 ===
  ohmi_main: ohmiMainLine,
  ohmi_taga: ohmiTagaLine,
  ohmi_yokaichi: ohmiYokaichiLine,

  // === 信楽高原鐵道 ===
  shigaraki: shigarakiLine,

  // === 和歌山電鐵 ===
  wakayama_kishigawa: wakayamaKishigawaLine,

  // === 紀州鉄道 ===
  kishu_railway: kishuRailwayLine,

  // === 比叡山鉄道 ===
  hieizan_cable: hieizanCableLine,

  // === 鞍馬寺 ===
  kurama_cable: kuramaCableLine,

  // === 丹後海陸交通 ===
  amanohashidate_cable: amanohashidateCableLine,

  // === 神戸六甲鉄道 ===
  rokko_cable: rokkoCableLine,

  // === こうべ未来都市機構 ===
  maya_cable: mayaCableLine,

  // === 智頭急行 ===
  chizu_express: chizuExpressLine,

  // === 若桜鉄道 ===
  wakasa_railway: wakasaRailwayLine,

  // === 一畑電車 ===
  ichibata_kita_matsue: ichibataKitaMatsueLine,
  ichibata_taisha: ichibataTaishaLine,

  // === 岡山電気軌道 ===
  okaden_higashiyama: okadenHigashiyamaLine,
  okaden_seikibashi: okadenSeikibashiLine,

  // === 水島臨海鉄道 ===
  mizushima_rinkai: mizushimaRinkaiLine,

  // === 井原鉄道 ===
  ibara_railway: ibaraRailwayLine,

  // === 広島電鉄 ===
  hiroden_1: hiroden1Line,
  hiroden_2: hiroden2Line,
  hiroden_3: hiroden3Line,
  hiroden_5: hiroden5Line,
  hiroden_6: hiroden6Line,
  hiroden_7: hiroden7Line,
  hiroden_8: hiroden8Line,
  hiroden_9: hiroden9Line,

  // === 広島高速交通 ===
  astram_line: astramLineLine,

  // === 錦川鉄道 ===
  nishikigawa: nishikigawaLine,
};

// 登録されている全路線の配列を取得
export function getAllLines(): LineDefinition[] {
  const lines = Object.values(LINES_REGISTRY);
  for (const line of lines) {
    if (!line.area && LINE_AREA_MAP[line.id]) {
      line.area = LINE_AREA_MAP[line.id];
    }
  }
  return lines;
}

export interface OperatorLinesGroup {
  operator: string;
  lines: LineDefinition[];
}

// 運行会社ごとの標準表示順序
export const OPERATOR_DISPLAY_ORDER = [
  'JR北海道',
  'JR東日本',
  'JR東海',
  'JR西日本',
  'JR東海交通事業',
  '東京メトロ',
  '東京都交通局',
  '東武鉄道',
  '西武鉄道',
  '京王電鉄',
  '京成電鉄',
  '京浜急行電鉄',
  '小田急電鉄',
  '東急電鉄',
  '横浜高速鉄道',
  '相模鉄道',
  '埼玉高速鉄道',
  '東葉高速鉄道',
  '横浜市交通局',
  '首都圏新都市鉄道',
  '東京臨海高速鉄道',
  '東京モノレール',
  'ゆりかもめ',
  '多摩都市モノレール',
  '千葉都市モノレール',
  '湘南モノレール',
  '埼玉新都市交通',
  '横浜シーサイドライン',
  '舞浜リゾートライン',
  '宇都宮ライトレール',
  '北総鉄道',
  '芝山鉄道',
  '秩父鉄道',
  '関東鉄道',
  '流鉄',
  '銚子電気鉄道',
  '小湊鉄道',
  'いすみ鉄道',
  '山万',
  '江ノ島電鉄',
  '小田急箱根',
  '伊豆箱根鉄道',
  'わたらせ渓谷鐵道',
  '上信電鉄',
  '上毛電気鉄道',
  '真岡鐵道',
  '鹿島臨海鉄道',
  'ひたちなか海浜鉄道',
  '筑波観光鉄道',
  '高尾登山電鉄',
  '御岳登山鉄道',
  '大山観光電鉄',
  '富士山麓電気鉄道',
  '伊豆急行',
  '十国峠',
  '北越急行',
  'えちごトキめき鉄道',
  'しなの鉄道',
  '長野電鉄',
  'アルピコ交通',
  '上田電鉄',
  '仙台空港鉄道',
  '仙台市交通局',
  '阿武隈急行',
  '福島交通',
  '山形鉄道',
  '野岩鉄道',
  '会津鉄道',
  '三陸鉄道',
  'IGRいわて銀河鉄道',
  '青い森鉄道',
  '由利高原鉄道',
  '秋田内陸縦貫鉄道',
  '弘南鉄道',
  '津軽鉄道',
  '青函トンネル記念館',
  'ハピラインふくい',
  'IRいしかわ鉄道',
  'あいの風とやま鉄道',
  'のと鉄道',
  '富山地方鉄道',
  '万葉線',
  '黒部峡谷鉄道',
  '立山黒部貫光',
  '北陸鉄道',
  'えちぜん鉄道',
  '福井鉄道',
  '名古屋鉄道',
  '名古屋市交通局',
  '名古屋臨海高速鉄道',
  '愛知高速交通',
  '名古屋ガイドウェイバス',
  '愛知環状鉄道',
  '豊橋鉄道',
  '岳南電車',
  '静岡鉄道',
  '大井川鐵道',
  '遠州鉄道',
  '天竜浜名湖鉄道',
  '明知鉄道',
  '長良川鉄道',
  '樽見鉄道',
  '養老鉄道',
  '伊勢鉄道',
  '三岐鉄道',
  '四日市あすなろう鉄道',
  '伊賀鉄道',
  '近畿日本鉄道',
  '阪急電鉄',
  '阪神電気鉄道',
  '京阪電気鉄道',
  '南海電気鉄道',
  'Osaka Metro',
  '京都市交通局',
  '神戸市交通局',
  '北大阪急行電鉄',
  '大阪モノレール',
  '神戸新交通',
  '阪堺電気軌道',
  '水間鉄道',
  '山陽電気鉄道',
  '神戸電鉄',
  '能勢電鉄',
  '北条鉄道',
  '京福電気鉄道',
  '叡山電鉄',
  '嵯峨野観光鉄道',
  '京都丹後鉄道',
  '近江鉄道',
  '信楽高原鐵道',
  '和歌山電鐵',
  '紀州鉄道',
  '比叡山鉄道',
  '鞍馬寺',
  '丹後海陸交通',
  '神戸六甲鉄道',
  'こうべ未来都市機構',
  '智頭急行',
  '若桜鉄道',
  '一畑電車',
  '岡山電気軌道',
  '水島臨海鉄道',
  '井原鉄道',
  '広島電鉄',
  '広島高速交通',
  '錦川鉄道',
];

// 運行会社ごとにグループ化した路線リストを取得
export function getLinesGroupedByOperator(): OperatorLinesGroup[] {
  const allLines = getAllLines();
  const map = new Map<string, LineDefinition[]>();

  for (const line of allLines) {
    const op = line.operator || 'その他';
    const list = map.get(op);
    if (list) {
      list.push(line);
    } else {
      map.set(op, [line]);
    }
  }

  const sortedOperators = Array.from(map.keys()).sort((a, b) => {
    const idxA = OPERATOR_DISPLAY_ORDER.indexOf(a);
    const idxB = OPERATOR_DISPLAY_ORDER.indexOf(b);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.localeCompare(b, 'ja');
  });

  return sortedOperators.map((operator) => ({
    operator,
    lines: map.get(operator)!,
  }));
}

// エリアマッピング
export const LINE_AREA_MAP: Record<string, RegionArea> = {
  jr_tokaido_shinkansen: 'tokai',
  jr_sanyo_shinkansen: 'kansai',
  jr_tohoku_shinkansen: 'tohoku',
  jr_hokkaido_shinkansen: 'tohoku',
  jr_joetsu_shinkansen: 'koshinetsu',
  jr_hokuriku_shinkansen: 'hokuriku',
  jr_yamagata_shinkansen: 'tohoku',
  jr_akita_shinkansen: 'tohoku',
  jr_yamanote: 'kanto',
  jr_keihin_tohoku_negishi: 'kanto',
  jr_ueno_tokyo: 'kanto',
  jr_shonan_shinjuku: 'kanto',
  jr_tokaido: 'kanto',
  jr_yokosuka: 'kanto',
  jr_chuo: 'kanto',
  jr_chuo_sobu_local: 'kanto',
  jr_sobu_rapid: 'kanto',
  jr_utsunomiya: 'kanto',
  jr_takasaki: 'kanto',
  jr_joban_rapid: 'kanto',
  jr_joban_local: 'kanto',
  jr_saikyo: 'kanto',
  jr_musashino: 'kanto',
  jr_keiyo: 'kanto',
  jr_yokohama: 'kanto',
  jr_nambu: 'kanto',
  jr_tsurumi: 'kanto',
  jr_sotetsu_jr_direct: 'kanto',
  jr_kawagoe: 'kanto',
  jr_hachiko: 'kanto',
  jr_ome: 'kanto',
  jr_itsukaichi: 'kanto',
  jr_sobu_main: 'kanto',
  jr_narita: 'kanto',
  jr_sotobo: 'kanto',
  jr_uchibo: 'kanto',
  jr_togane: 'kanto',
  jr_kururi: 'kanto',
  jr_ryomo: 'kanto',
  jr_agatsuma: 'kanto',
  jr_karasuyama: 'kanto',
  jr_nikko: 'kanto',
  jr_mito: 'kanto',
  jr_suigun: 'kanto',
  jr_kashima: 'kanto',
  jr_ito: 'tokai',
  jr_chuo_main: 'koshinetsu',
  jr_chuo_tatsuno: 'koshinetsu',
  jr_shinonoi: 'koshinetsu',
  jr_oito_east: 'koshinetsu',
  jr_koumi: 'koshinetsu',
  jr_iiyama: 'koshinetsu',
  jr_joetsu: 'koshinetsu',
  jr_shinetsu_takasaki_yokokawa: 'koshinetsu',
  jr_shinetsu_naoetsu_niigata: 'koshinetsu',
  jr_echigo: 'koshinetsu',
  jr_yahiko: 'koshinetsu',
  jr_hakushin: 'koshinetsu',
  jr_uetsu_main: 'koshinetsu',
  jr_joban_toride_iwaki: 'tohoku',
  jr_joban_iwaki_sendai: 'tohoku',
  jr_tohoku_kuroiso_fukushima: 'tohoku',
  jr_tohoku_fukushima_sendai: 'tohoku',
  jr_tohoku_sendai_ichinoseki: 'tohoku',
  jr_tohoku_rifu: 'tohoku',
  jr_tohoku_ichinoseki_morioka: 'tohoku',
  jr_senzan: 'tohoku',
  jr_senseki: 'tohoku',
  jr_senseki_tohoku: 'tohoku',
  jr_ishinomaki: 'tohoku',
  jr_ou_fukushima_shinjo: 'tohoku',
  jr_ou_shinjo_omagari: 'tohoku',
  jr_ou_omagari_akita: 'tohoku',
  jr_ou_akita_aomori: 'tohoku',
  jr_tazawako: 'tohoku',
  jr_kitakami: 'tohoku',
  jr_kamaishi: 'tohoku',
  jr_yamada: 'tohoku',
  jr_hachinohe: 'tohoku',
  jr_hanawa: 'tohoku',
  jr_ominato: 'tohoku',
  jr_tsugaru: 'tohoku',
  jr_gono: 'tohoku',
  jr_oga: 'tohoku',
  jr_banetsu_east: 'tohoku',
  jr_banetsu_west: 'tohoku',
  jr_tadami: 'tohoku',
  jr_yonesaka: 'tohoku',
  jr_aterazawa: 'tohoku',
  jr_rikuu_east: 'tohoku',
  jr_rikuu_west: 'tohoku',
  jr_kesennuma: 'tohoku',
  jr_kesennuma_brt: 'tohoku',
  jr_ofunato: 'tohoku',
  jr_ofunato_brt: 'tohoku',
  jr_gala_yuzawa: 'koshinetsu',
  jr_tokaido_atami_toyohashi: 'tokai',
  jr_tokaido_toyohashi_maibara: 'tokai',
  jr_tokaido_minoakasaka: 'tokai',
  jr_gotemba: 'tokai',
  jr_minobu: 'tokai',
  jr_iida: 'tokai',
  jr_chuo_west: 'tokai',
  jr_taita: 'tokai',
  jr_takayama: 'tokai',
  jr_kansai_nagoya_kameyama: 'tokai',
  jr_taketoyo: 'tokai',
  jr_kisei_kameyama_shingu: 'tokai',
  jr_meisho: 'tokai',
  jr_sangu: 'tokai',
  jr_biwako: 'kansai',
  jr_kyoto: 'kansai',
  jr_kobe: 'kansai',
  jr_sanyo_himeji_kamigori: 'kansai',
  jr_ako: 'kansai',
  jr_osaka_loop: 'kansai',
  jr_yumesaki: 'kansai',
  jr_tozai: 'kansai',
  jr_gakken_toshi: 'kansai',
  jr_takarazuka: 'kansai',
  jr_fukuchiyama_north: 'kansai',
  jr_osaka_higashi: 'kansai',
  jr_yamatoji: 'kansai',
  jr_nara: 'kansai',
  jr_sakurai: 'kansai',
  jr_wakayama: 'kansai',
  jr_hanwa: 'kansai',
  jr_kansai_airport: 'kansai',
  jr_kinokuni: 'kansai',
  jr_kosei: 'kansai',
  jr_kusatsu: 'kansai',
  jr_hokuriku_maibara_tsuruga: 'hokuriku',
  jr_sagano: 'kansai',
  jr_sanin_sonobe_kinosaki: 'kansai',
  jr_maizuru: 'kansai',
  jr_obama: 'hokuriku',
  jr_kakogawa: 'kansai',
  jr_bantan: 'kansai',
  jr_kishin: 'kansai',
  jr_wadamisaki: 'kansai',
  jr_kansai_kameyama_kamo: 'kansai',
  jr_oito_west: 'koshinetsu',
  jr_hanwa_hagoromo: 'kansai',
  jr_etsumi_hoku: 'hokuriku',
  jr_himi: 'hokuriku',
  jr_johana: 'hokuriku',
  jr_nanao: 'hokuriku',
  jr_fukuen: 'chugoku',
  jr_gantoku: 'chugoku',
  jr_geibi: 'chugoku',
  jr_hakubi: 'chugoku',
  jr_inbi: 'chugoku',
  jr_kabe: 'chugoku',
  jr_kibi: 'chugoku',
  jr_kishin_west: 'chugoku',
  jr_kisuki: 'chugoku',
  jr_kure: 'chugoku',
  jr_mine: 'chugoku',
  jr_onoda: 'chugoku',
  jr_sakai: 'chugoku',
  jr_sanin_izumoshi_masuda: 'chugoku',
  jr_sanin_kinosaki_tottori: 'chugoku',
  jr_sanin_masuda_shimonoseki: 'chugoku',
  jr_sanin_senzaki: 'chugoku',
  jr_sanin_tottori_yonago: 'chugoku',
  jr_sanin_yonago_izumoshi: 'chugoku',
  jr_sanyo_itozaki_iwakuni: 'chugoku',
  jr_sanyo_iwakuni_shimonoseki: 'chugoku',
  jr_sanyo_kamigori_okayama: 'chugoku',
  jr_sanyo_okayama_itozaki: 'chugoku',
  jr_seto_ohashi: 'chugoku',
  jr_tsuyama: 'chugoku',
  jr_ube: 'chugoku',
  jr_uno: 'chugoku',
  jr_yamaguchi: 'chugoku',
  tkj_johoku: 'tokai',
  tokyo_metro_ginza: 'kanto',
  tokyo_metro_marunouchi: 'kanto',
  tokyo_metro_hibiya: 'kanto',
  tokyo_metro_tozai: 'kanto',
  tokyo_metro_chiyoda: 'kanto',
  tokyo_metro_yurakucho: 'kanto',
  tokyo_metro_hanzomon: 'kanto',
  tokyo_metro_namboku: 'kanto',
  tokyo_metro_fukutoshin: 'kanto',
  toei_asakusa: 'kanto',
  toei_mita: 'kanto',
  toei_shinjuku: 'kanto',
  toei_oedo: 'kanto',
  toei_arakawa: 'kanto',
  toei_nippori_toneri: 'kanto',
  tobu_skytree: 'kanto',
  tobu_isesaki: 'kanto',
  tobu_kameido: 'kanto',
  tobu_daishi: 'kanto',
  tobu_sano: 'kanto',
  tobu_koizumi: 'kanto',
  tobu_kiryu: 'kanto',
  tobu_nikko: 'kanto',
  tobu_utsunomiya: 'kanto',
  tobu_kinugawa: 'kanto',
  tobu_urban_park: 'kanto',
  tobu_tojo: 'kanto',
  tobu_ogose: 'kanto',
  seibu_ikebukuro: 'kanto',
  seibu_yurakucho: 'kanto',
  seibu_toshima: 'kanto',
  seibu_sayama: 'kanto',
  seibu_shinjuku: 'kanto',
  seibu_haijima: 'kanto',
  seibu_tamako: 'kanto',
  seibu_kokubunji: 'kanto',
  seibu_seibuen: 'kanto',
  seibu_tamagawa: 'kanto',
  seibu_yamaguchi: 'kanto',
  keio_line: 'kanto',
  keio_new: 'kanto',
  keio_sagamihara: 'kanto',
  keio_keibajo: 'kanto',
  keio_dobutsuen: 'kanto',
  keio_takao: 'kanto',
  keio_inokashira: 'kanto',
  keisei_main: 'kanto',
  keisei_oshiage: 'kanto',
  keisei_kanamachi: 'kanto',
  keisei_chiba: 'kanto',
  keisei_chihara: 'kanto',
  keisei_higashi_narita: 'kanto',
  keisei_narita_sky_access: 'kanto',
  keisei_matsudo: 'kanto',
  keikyu_main: 'kanto',
  keikyu_airport: 'kanto',
  keikyu_daishi: 'kanto',
  keikyu_zushi: 'kanto',
  keikyu_kurihama: 'kanto',
  odakyu_odawara: 'kanto',
  odakyu_enoshima: 'kanto',
  odakyu_tama: 'kanto',
  tokyu_toyoko: 'kanto',
  tokyu_shin_yokohama: 'kanto',
  tokyu_meguro: 'kanto',
  tokyu_denentoshi: 'kanto',
  tokyu_oimachi: 'kanto',
  tokyu_ikegami: 'kanto',
  tokyu_tamagawa: 'kanto',
  tokyu_setagaya: 'kanto',
  tokyu_kodomonokuni: 'kanto',
  minatomirai: 'kanto',
  sotetsu_shin_yokohama: 'kanto',
  sotetsu_main: 'kanto',
  sotetsu_izumino: 'kanto',
  saitama_rapid: 'kanto',
  toyo_rapid: 'kanto',
  yokohama_blue: 'kanto',
  yokohama_green: 'kanto',
  tsukuba_express: 'kanto',
  rinkai: 'kanto',
  tokyo_monorail: 'kanto',
  yurikamome: 'kanto',
  tama_monorail: 'kanto',
  chiba_monorail_1: 'kanto',
  chiba_monorail_2: 'kanto',
  shonan_monorail: 'kanto',
  new_shuttle: 'kanto',
  seaside_line: 'kanto',
  disney_resort_line: 'kanto',
  utsunomiya_light_rail: 'kanto',
  hokuso: 'kanto',
  shibayama: 'kanto',
  chichibu: 'kanto',
  kanto_joso: 'kanto',
  kanto_ryugasaki: 'kanto',
  ryutetsu: 'kanto',
  choshi: 'kanto',
  kominato: 'kanto',
  isumi: 'kanto',
  yamaman_yukarigaoka: 'kanto',
  enoden: 'kanto',
  hakone_tozan: 'kanto',
  hakone_cable: 'kanto',
  izuhakone_sunzu: 'tokai',
  izuhakone_daiyuzan: 'kanto',
  watarase_keikoku: 'kanto',
  joshin: 'kanto',
  jomo: 'kanto',
  moka: 'kanto',
  kashima_rinkai: 'kanto',
  hitachinaka: 'kanto',
  tsukuba_cable: 'kanto',
  takao_cable: 'kanto',
  mitake_cable: 'kanto',
  oyama_cable: 'kanto',
  fujikyu: 'koshinetsu',
  izukyu: 'tokai',
  jukkoku_cable: 'tokai',
  hokuhoku: 'koshinetsu',
  echigo_tokimeki_myoko_haneuma: 'koshinetsu',
  echigo_tokimeki_nihonkai_hisui: 'koshinetsu',
  shinano_shinano: 'koshinetsu',
  shinano_kita_shinano: 'koshinetsu',
  nagano_dentetsu: 'koshinetsu',
  alpico_kamikochi: 'koshinetsu',
  ueda_bessho: 'koshinetsu',
  sendai_airport: 'tohoku',
  sendai_subway_namboku: 'tohoku',
  sendai_subway_tozai: 'tohoku',
  abukuma_express: 'tohoku',
  fukushima_iizaka: 'tohoku',
  yamagata_flower_nagai: 'tohoku',
  yagan: 'tohoku',
  aizu: 'tohoku',
  sanriku_rias: 'tohoku',
  igr_iwate_ginga: 'tohoku',
  aoimori: 'tohoku',
  yuri_kogen: 'tohoku',
  akita_nairiku: 'tohoku',
  konan_konan: 'tohoku',
  konan_owani: 'tohoku',
  tsugaru_railway: 'tohoku',
  seikan_tunnel_cable: 'tohoku',
  hapi_line_fukui: 'hokuriku',
  ir_ishikawa: 'hokuriku',
  ainokaze_toyama: 'hokuriku',
  noto_nanao: 'hokuriku',
  toyama_chitetsu_fujikoshi_kamidaki: 'hokuriku',
  toyama_chitetsu_loop: 'hokuriku',
  toyama_chitetsu_main: 'hokuriku',
  toyama_chitetsu_tateyama: 'hokuriku',
  toyama_chitetsu_toyamako: 'hokuriku',
  toyama_chitetsu_tram: 'hokuriku',
  manyosen: 'hokuriku',
  kurobe_gorge: 'hokuriku',
  kurobe_cable: 'hokuriku',
  tateyama_cable: 'hokuriku',
  hokutetsu_asanogawa: 'hokuriku',
  hokutetsu_ishikawa: 'hokuriku',
  echizen_katsuyama_eiheiji: 'hokuriku',
  echizen_mikuni_awara: 'hokuriku',
  fukui_fukubu: 'hokuriku',
  meitetsu_airport: 'tokai',
  meitetsu_bisai: 'tokai',
  meitetsu_chikko: 'tokai',
  meitetsu_chita_new: 'tokai',
  meitetsu_gamagori: 'tokai',
  meitetsu_hashima: 'tokai',
  meitetsu_hiromi: 'tokai',
  meitetsu_inuyama: 'tokai',
  meitetsu_kakamigahara: 'tokai',
  meitetsu_komaki: 'tokai',
  meitetsu_kowa: 'tokai',
  meitetsu_mikawa_umi: 'tokai',
  meitetsu_mikawa_yama: 'tokai',
  meitetsu_nagoya: 'tokai',
  meitetsu_nishio: 'tokai',
  meitetsu_seto: 'tokai',
  meitetsu_takehana: 'tokai',
  meitetsu_tokoname: 'tokai',
  meitetsu_toyokawa: 'tokai',
  meitetsu_toyota: 'tokai',
  meitetsu_tsushima: 'tokai',
  nagoya_higashiyama: 'tokai',
  nagoya_kamiiida: 'tokai',
  nagoya_meijo: 'tokai',
  nagoya_meiko: 'tokai',
  nagoya_sakuradori: 'tokai',
  nagoya_tsurumai: 'tokai',
  aonami: 'tokai',
  linimo: 'tokai',
  yutorito: 'tokai',
  aichi_loop: 'tokai',
  toyotetsu_atsumi: 'tokai',
  toyotetsu_azumada: 'tokai',
  gakunan: 'tokai',
  shizutetsu: 'tokai',
  oigawa_ikawa: 'tokai',
  oigawa_main: 'tokai',
  entetsu: 'tokai',
  tenhama: 'tokai',
  akechi: 'tokai',
  nagaragawa: 'tokai',
  tarumi: 'tokai',
  yoro: 'tokai',
  ise_railway: 'tokai',
  sangi_hokusei: 'tokai',
  sangi_sangi: 'tokai',
  asunarou_hachioji: 'tokai',
  asunarou_utsube: 'tokai',
  iga_railway: 'tokai',
  kintetsu_domyoji: 'kansai',
  kintetsu_gose: 'kansai',
  kintetsu_ikoma: 'kansai',
  kintetsu_ikoma_cable: 'kansai',
  kintetsu_kashihara: 'kansai',
  kintetsu_keihanna: 'kansai',
  kintetsu_kyoto: 'kansai',
  kintetsu_minami_osaka: 'kansai',
  kintetsu_nagano: 'kansai',
  kintetsu_nagoya: 'tokai',
  kintetsu_namba: 'kansai',
  kintetsu_nara: 'kansai',
  kintetsu_nishishigi_cable: 'kansai',
  kintetsu_osaka: 'kansai',
  kintetsu_shigi: 'kansai',
  kintetsu_shima: 'tokai',
  kintetsu_suzuka: 'tokai',
  kintetsu_tawaramoto: 'kansai',
  kintetsu_tenri: 'kansai',
  kintetsu_toba: 'tokai',
  kintetsu_yamada: 'tokai',
  kintetsu_yoshino: 'kansai',
  kintetsu_yunoyama: 'tokai',
  hankyu_arashiyama: 'kansai',
  hankyu_imazu_north: 'kansai',
  hankyu_imazu_south: 'kansai',
  hankyu_itami: 'kansai',
  hankyu_kobe: 'kansai',
  hankyu_kobe_kosoku: 'kansai',
  hankyu_koyo: 'kansai',
  hankyu_kyoto: 'kansai',
  hankyu_minoo: 'kansai',
  hankyu_senri: 'kansai',
  hankyu_takarazuka: 'kansai',
  hanshin_kobe_kosoku: 'kansai',
  hanshin_main: 'kansai',
  hanshin_mukogawa: 'kansai',
  hanshin_namba: 'kansai',
  keihan_cable: 'kansai',
  keihan_ishiyama_sakamoto: 'kansai',
  keihan_katano: 'kansai',
  keihan_keishin: 'kansai',
  keihan_main: 'kansai',
  keihan_nakanoshima: 'kansai',
  keihan_oto: 'kansai',
  keihan_uji: 'kansai',
  nankai_airport: 'kansai',
  nankai_cable: 'kansai',
  nankai_kada: 'kansai',
  nankai_koya: 'kansai',
  nankai_main: 'kansai',
  nankai_semboku: 'kansai',
  nankai_shiomibashi: 'kansai',
  nankai_takashinohama: 'kansai',
  nankai_tanagawa: 'kansai',
  nankai_wakayamako: 'kansai',
  osaka_metro_chuo: 'kansai',
  osaka_metro_imazatosuji: 'kansai',
  osaka_metro_midosuji: 'kansai',
  osaka_metro_nagahori: 'kansai',
  osaka_metro_nanko: 'kansai',
  osaka_metro_sakaisuji: 'kansai',
  osaka_metro_sennichimae: 'kansai',
  osaka_metro_tanimachi: 'kansai',
  osaka_metro_yotsubashi: 'kansai',
  kyoto_karasuma: 'kansai',
  kyoto_tozai: 'kansai',
  kobe_hokushin: 'kansai',
  kobe_kaigan: 'kansai',
  kobe_seishin_yamate: 'kansai',
  kita_osaka_kyuko: 'kansai',
  osaka_monorail_main: 'kansai',
  osaka_monorail_saito: 'kansai',
  kobe_portliner: 'kansai',
  kobe_rokko_liner: 'kansai',
  hankai_hankai: 'kansai',
  hankai_uemachi: 'kansai',
  mizuma: 'kansai',
  sanyo_aboshi: 'kansai',
  sanyo_main: 'kansai',
  shintetsu_ao: 'kansai',
  shintetsu_arima: 'kansai',
  shintetsu_kobe_kosoku: 'kansai',
  shintetsu_koentoshi: 'kansai',
  shintetsu_sanda: 'kansai',
  noseden_myoken: 'kansai',
  noseden_nissei: 'kansai',
  hojo_railway: 'kansai',
  keifuku_eizan_cable: 'kansai',
  randen_arashiyama: 'kansai',
  randen_kitano: 'kansai',
  eiden_eizan: 'kansai',
  eiden_kurama: 'kansai',
  sagano_scenic: 'kansai',
  tantetsu_miyafuku: 'kansai',
  tantetsu_miyamai: 'kansai',
  tantetsu_miyatoyo: 'kansai',
  ohmi_main: 'kansai',
  ohmi_taga: 'kansai',
  ohmi_yokaichi: 'kansai',
  shigaraki: 'kansai',
  wakayama_kishigawa: 'kansai',
  kishu_railway: 'kansai',
  hieizan_cable: 'kansai',
  kurama_cable: 'kansai',
  amanohashidate_cable: 'kansai',
  rokko_cable: 'kansai',
  maya_cable: 'kansai',
  chizu_express: 'chugoku',
  wakasa_railway: 'chugoku',
  ichibata_kita_matsue: 'chugoku',
  ichibata_taisha: 'chugoku',
  okaden_higashiyama: 'chugoku',
  okaden_seikibashi: 'chugoku',
  mizushima_rinkai: 'chugoku',
  ibara_railway: 'chugoku',
  hiroden_1: 'chugoku',
  hiroden_2: 'chugoku',
  hiroden_3: 'chugoku',
  hiroden_5: 'chugoku',
  hiroden_6: 'chugoku',
  hiroden_7: 'chugoku',
  hiroden_8: 'chugoku',
  hiroden_9: 'chugoku',
  astram_line: 'chugoku',
  nishikigawa: 'chugoku',
};

export const AREA_INFO: Record<RegionArea, { name: string; icon: string }> = {
  kanto: { name: '関東', icon: '' },
  koshinetsu: { name: '甲信越', icon: '' },
  tohoku: { name: '東北', icon: '' },
  hokuriku: { name: '北陸', icon: '' },
  tokai: { name: '東海', icon: '' },
  kansai: { name: '近畿・関西', icon: '' },
  chugoku: { name: '中国', icon: '' },
};

export const AREA_DISPLAY_ORDER: RegionArea[] = ['kanto', 'koshinetsu', 'tohoku', 'hokuriku', 'tokai', 'kansai', 'chugoku'];

export interface AreaLinesGroup {
  area: RegionArea;
  title: string;
  icon: string;
  lines: LineDefinition[];
}

// エリア内での運行会社の標準優先順序
export const AREA_OPERATOR_ORDER: Record<RegionArea, string[]> = {
  kanto: [
    'JR東日本',
    '東京メトロ',
    '東京都交通局',
    '東武鉄道',
    '西武鉄道',
    '京王電鉄',
    '京成電鉄',
    '京浜急行電鉄',
    '小田急電鉄',
    '東急電鉄',
    '横浜高速鉄道',
    '相模鉄道',
    '埼玉高速鉄道',
    '東葉高速鉄道',
    '横浜市交通局',
    '首都圏新都市鉄道',
    '東京臨海高速鉄道',
    '東京モノレール',
    'ゆりかもめ',
    '多摩都市モノレール',
    '千葉都市モノレール',
    '湘南モノレール',
    '埼玉新都市交通',
    '横浜シーサイドライン',
    '舞浜リゾートライン',
    '宇都宮ライトレール',
    '北総鉄道',
    '芝山鉄道',
    '秩父鉄道',
    '関東鉄道',
    '流鉄',
    '銚子電気鉄道',
    '小湊鉄道',
    'いすみ鉄道',
    '山万',
    '江ノ島電鉄',
    '小田急箱根',
    '伊豆箱根鉄道',
    'わたらせ渓谷鐵道',
    '上信電鉄',
    '上毛電気鉄道',
    '真岡鐵道',
    '鹿島臨海鉄道',
    'ひたちなか海浜鉄道',
    '筑波観光鉄道',
    '高尾登山電鉄',
    '御岳登山鉄道',
    '大山観光電鉄',
  ],
  koshinetsu: [
    'JR東日本',
    'JR西日本',
    '富士山麓電気鉄道',
    '北越急行',
    'えちごトキめき鉄道',
    'しなの鉄道',
    '長野電鉄',
    'アルピコ交通',
    '上田電鉄',
  ],
  tohoku: [
    'JR北海道',
    'JR東日本',
    '仙台空港鉄道',
    '仙台市交通局',
    '阿武隈急行',
    '福島交通',
    '山形鉄道',
    '野岩鉄道',
    '会津鉄道',
    '三陸鉄道',
    'IGRいわて銀河鉄道',
    '青い森鉄道',
    '由利高原鉄道',
    '秋田内陸縦貫鉄道',
    '弘南鉄道',
    '津軽鉄道',
    '青函トンネル記念館',
  ],
  hokuriku: [
    'JR西日本',
    'ハピラインふくい',
    'IRいしかわ鉄道',
    'あいの風とやま鉄道',
    'のと鉄道',
    '富山地方鉄道',
    '万葉線',
    '黒部峡谷鉄道',
    '立山黒部貫光',
    '北陸鉄道',
    'えちぜん鉄道',
    '福井鉄道',
  ],
  tokai: [
    'JR東海',
    'JR東日本',
    'JR東海交通事業',
    '名古屋鉄道',
    '近畿日本鉄道',
    '名古屋市交通局',
    '名古屋臨海高速鉄道',
    '愛知高速交通',
    '名古屋ガイドウェイバス',
    '愛知環状鉄道',
    '豊橋鉄道',
    '伊豆急行',
    '伊豆箱根鉄道',
    '十国峠',
    '岳南電車',
    '静岡鉄道',
    '大井川鐵道',
    '遠州鉄道',
    '天竜浜名湖鉄道',
    '明知鉄道',
    '長良川鉄道',
    '樽見鉄道',
    '養老鉄道',
    '伊勢鉄道',
    '三岐鉄道',
    '四日市あすなろう鉄道',
    '伊賀鉄道',
  ],
  kansai: [
    'JR西日本',
    '近畿日本鉄道',
    '阪急電鉄',
    '阪神電気鉄道',
    '京阪電気鉄道',
    '南海電気鉄道',
    'Osaka Metro',
    '京都市交通局',
    '神戸市交通局',
    '北大阪急行電鉄',
    '大阪モノレール',
    '神戸新交通',
    '阪堺電気軌道',
    '水間鉄道',
    '山陽電気鉄道',
    '神戸電鉄',
    '能勢電鉄',
    '北条鉄道',
    '京福電気鉄道',
    '叡山電鉄',
    '嵯峨野観光鉄道',
    '京都丹後鉄道',
    '近江鉄道',
    '信楽高原鐵道',
    '和歌山電鐵',
    '紀州鉄道',
    '比叡山鉄道',
    '鞍馬寺',
    '丹後海陸交通',
    '神戸六甲鉄道',
    'こうべ未来都市機構',
  ],
  chugoku: [
    'JR西日本',
    '智頭急行',
    '若桜鉄道',
    '一畑電車',
    '岡山電気軌道',
    '水島臨海鉄道',
    '井原鉄道',
    '広島電鉄',
    '広島高速交通',
    '錦川鉄道',
  ],
};

// 運行エリアごとにグループ化した路線リストを取得
export function getLinesGroupedByArea(): AreaLinesGroup[] {
  const allLines = getAllLines();
  const map = new Map<RegionArea, LineDefinition[]>();
  for (const a of AREA_DISPLAY_ORDER) {
    map.set(a, []);
  }

  for (const line of allLines) {
    const area = line.area || LINE_AREA_MAP[line.id] || 'kanto';
    const list = map.get(area);
    if (list) {
      list.push(line);
    } else {
      map.set(area, [line]);
    }
  }

  return AREA_DISPLAY_ORDER.map((area) => {
    const rawLines = map.get(area) || [];
    const opOrder = AREA_OPERATOR_ORDER[area] || [];
    // 会社間の優先度でソート（同一会社内は LINES_REGISTRY の定義順序を維持）
    const sortedLines = [...rawLines].sort((a, b) => {
      const opA = a.operator || '';
      const opB = b.operator || '';
      if (opA === opB) return 0;
      const idxA = opOrder.indexOf(opA);
      const idxB = opOrder.indexOf(opB);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });

    return {
      area,
      title: AREA_INFO[area].name,
      icon: AREA_INFO[area].icon,
      lines: sortedLines,
    };
  });
}


// 路線IDによる路線定義の取得
export function getLine(lineId: LineId): LineDefinition | undefined {
  return LINES_REGISTRY[lineId];
}

// 選択された路線（または全路線）の駅リストを取得（駅ID重複を除外してユニーク化）
export function getCombinedStations(selectedLineIds?: LineId[]): Station[] {
  const lines = selectedLineIds !== undefined
    ? selectedLineIds.map((id) => LINES_REGISTRY[id]).filter(Boolean)
    : getAllLines();

  const seen = new Set<string>();
  const result: Station[] = [];
  for (const line of lines) {
    for (const st of line.stations) {
      if (!seen.has(st.id)) {
        seen.add(st.id);
        result.push(st);
      }
    }
  }
  return result;
}

// 選択された路線（または全路線）の線路セグメントを取得
export function getCombinedTrackSegments(selectedLineIds?: LineId[]): TrackSegment[] {
  const lines = selectedLineIds !== undefined
    ? selectedLineIds.map((id) => LINES_REGISTRY[id]).filter(Boolean)
    : getAllLines();

  return lines.flatMap((l) => l.trackSegments);
}

// 選択された路線（または全路線）の列車種別設定を取得
export function getCombinedTrainTypes(selectedLineIds?: LineId[]): Record<string, TrainTypeConfig> {
  const lines = selectedLineIds !== undefined
    ? selectedLineIds.map((id) => LINES_REGISTRY[id]).filter(Boolean)
    : getAllLines();

  const combined: Record<string, TrainTypeConfig> = {};
  for (const line of lines) {
    for (const [key, conf] of Object.entries(line.trainTypes)) {
      // 共通キー（local 等）は先行路線（東上線の #1e1c1c 普通）を維持
      if (!combined[key]) {
        combined[key] = conf;
      }
      combined[`${line.id}_${key}`] = conf;
    }
  }
  return combined;
}

// 路線と種別キーから種別設定を取得（路線固有の設定を優先、未指定時は全登録路線から検索、カスタム種別の上書きに対応）
export function getTrainTypeConfig(
  type: string,
  lineId?: LineId,
  customTrainType?: CustomTrainTypeConfig
): TrainTypeConfig {
  let baseConfig: TrainTypeConfig | undefined;

  if (lineId && LINES_REGISTRY[lineId]) {
    baseConfig = LINES_REGISTRY[lineId].trainTypes[type];
  }

  if (!baseConfig && type === 'test_run') {
    baseConfig = {
      key: 'test_run',
      name: '試運転',
      nameEn: 'Test Run',
      shortName: '試',
      color: '#0284c7',
      textColor: '#ffffff',
      bgColor: '#0284c7',
      borderColor: '#0369a1',
    };
  }

  if (!baseConfig) {
    for (const line of getAllLines()) {
      if (line.trainTypes[type]) {
        baseConfig = line.trainTypes[type];
        break;
      }
    }
  }

  if (!baseConfig) {
    const safeType = typeof type === 'string' && type.length > 0 ? type : 'local';
    const isMissingType = typeof type !== 'string' || type.length === 0;
    baseConfig = {
      key: safeType,
      name: isMissingType ? '普通' : safeType,
      nameEn: isMissingType ? 'Local' : safeType,
      shortName: isMissingType ? '普通' : safeType.slice(0, 2),
      color: '#1e1c1c',
      textColor: '#ffffff',
      bgColor: '#1e1c1c',
      borderColor: '#4a4646',
    };
  }

  if (customTrainType && (customTrainType.name || customTrainType.color || customTrainType.shortName)) {
    const resolvedName = customTrainType.name?.trim() || baseConfig.name;
    const resolvedShort =
      customTrainType.shortName?.trim() ||
      (customTrainType.name?.trim() ? customTrainType.name.trim().slice(0, 2) : baseConfig.shortName);
    const resolvedColor = customTrainType.color || baseConfig.bgColor;
    return {
      ...baseConfig,
      name: resolvedName,
      shortName: resolvedShort,
      color: resolvedColor,
      bgColor: resolvedColor,
      borderColor: resolvedColor,
    };
  }

  return baseConfig;
}

// 選択された路線（または全路線）のダイヤ（全列車）を取得
export function getCombinedGlobalTimetable(selectedLineIds?: LineId[]): TimetableTrip[] {
  const lines = selectedLineIds !== undefined
    ? selectedLineIds.map((id) => LINES_REGISTRY[id]).filter(Boolean)
    : getAllLines();

  return lines.flatMap((l) => l.globalTimetable);
}

// 選択された路線（または全路線）の各駅時刻表ストアを取得
export function getCombinedStationTimetables(selectedLineIds?: LineId[]): StationTimetableStore {
  const lines = selectedLineIds !== undefined
    ? selectedLineIds.map((id) => LINES_REGISTRY[id]).filter(Boolean)
    : getAllLines();

  const combined: StationTimetableStore = {
    weekday: {},
    holiday: {},
  };

  for (const line of lines) {
    for (const day of ['weekday', 'holiday'] as const) {
      if (!line.stationTimetables[day]) continue;
      for (const [stId, tt] of Object.entries(line.stationTimetables[day])) {
        if (!combined[day][stId]) {
          combined[day][stId] = {
            inbound: [...(tt.inbound || [])],
            outbound: [...(tt.outbound || [])],
          };
        } else {
          // 境界駅（高尾等）で同一駅が存在する場合、重複なくマージして時刻順ソート
          const existing = combined[day][stId];
          const mergeDepartures = (curr: typeof existing.inbound, incoming: typeof existing.inbound) => {
            const seen = new Set(curr.map((d) => `${d.sec}_${d.d}_${d.no}`));
            for (const inc of incoming) {
              const key = `${inc.sec}_${inc.d}_${inc.no}`;
              if (!seen.has(key)) {
                curr.push(inc);
                seen.add(key);
              }
            }
            curr.sort((a, b) => a.sec - b.sec);
          };
          mergeDepartures(existing.inbound, tt.inbound || []);
          mergeDepartures(existing.outbound, tt.outbound || []);
        }
      }
    }
  }

  return combined;
}

// 選択された路線群のすべての駅をピッタリ包含するバウンディングボックスを計算
export function calculateBoundsForLines(selectedLineIds: LineId[]): [[number, number], [number, number]] {
  const stations = getCombinedStations(selectedLineIds);
  if (stations.length === 0) {
    // デフォルト（東京・埼玉広域）
    return [
      [35.60, 139.15],
      [36.15, 139.75],
    ];
  }

  let minLat = Infinity;
  let maxLat = -Infinity;
  let minLng = Infinity;
  let maxLng = -Infinity;

  for (const st of stations) {
    if (st.lat < minLat) minLat = st.lat;
    if (st.lat > maxLat) maxLat = st.lat;
    if (st.lng < minLng) minLng = st.lng;
    if (st.lng > maxLng) maxLng = st.lng;
  }

  // 余白パディング（約0.015度 = 約1.5km）
  const latPadding = 0.015;
  const lngPadding = 0.015;

  return [
    [minLat - latPadding, minLng - lngPadding],
    [maxLat + latPadding, maxLng + lngPadding],
  ];
}

// 同一駅名または隣接接続異名駅ペア（例: 大鰐↔大鰐温泉, 津軽五所川原↔五所川原, 鷹巣↔鷹ノ巣）
const ADJACENT_STATION_ALIASES: Record<string, string[]> = {
  '大鰐': ['大鰐温泉'],
  '大鰐温泉': ['大鰐'],
  '津軽五所川原': ['五所川原'],
  '五所川原': ['津軽五所川原'],
  '鷹巣': ['鷹ノ巣'],
  '鷹ノ巣': ['鷹巣'],
  '大阪': ['梅田', '大阪梅田', '東梅田', '西梅田'],
  '梅田': ['大阪', '大阪梅田', '東梅田', '西梅田'],
  '大阪梅田': ['大阪', '梅田', '東梅田', '西梅田'],
  '東梅田': ['大阪', '梅田', '大阪梅田', '西梅田'],
  '西梅田': ['大阪', '梅田', '大阪梅田', '東梅田'],
  '三ノ宮': ['神戸三宮', '三宮', '三宮・花時計前'],
  '神戸三宮': ['三ノ宮', '三宮', '三宮・花時計前'],
  '三宮': ['三ノ宮', '神戸三宮', '三宮・花時計前'],
  '三宮・花時計前': ['三ノ宮', '神戸三宮', '三宮'],
  '難波': ['大阪難波', 'なんば', 'JR難波', '近鉄日本橋'],
  '大阪難波': ['難波', 'なんば', 'JR難波'],
  'なんば': ['難波', '大阪難波', 'JR難波'],
  'JR難波': ['難波', '大阪難波', 'なんば'],
  '天王寺': ['大阪阿部野橋', '天王寺駅前'],
  '大阪阿部野橋': ['天王寺', '天王寺駅前'],
  '天王寺駅前': ['天王寺', '大阪阿部野橋'],
  '名古屋': ['名鉄名古屋', '近鉄名古屋'],
  '名鉄名古屋': ['名古屋', '近鉄名古屋'],
  '近鉄名古屋': ['名古屋', '名鉄名古屋'],
  '岐阜': ['名鉄岐阜'],
  '名鉄岐阜': ['岐阜'],
  '豊橋': ['新豊橋', '駅前'],
  '新豊橋': ['豊橋', '駅前'],
  '駅前': ['豊橋', '新豊橋'],
  '富山': ['電鉄富山', '富山駅'],
  '電鉄富山': ['富山', '富山駅'],
  '富山駅': ['富山', '電鉄富山'],
  '高岡': ['高岡駅'],
  '高岡駅': ['高岡'],
  '金沢': ['北鉄金沢'],
  '北鉄金沢': ['金沢'],
  '武生': ['たけふ新'],
  'たけふ新': ['武生'],
  '静岡': ['新静岡'],
  '新静岡': ['静岡'],
  '浜松': ['新浜松'],
  '新浜松': ['浜松'],
  '岡山': ['岡山駅前'],
  '岡山駅前': ['岡山'],
  '広島': ['広島駅'],
  '広島駅': ['広島'],
  '横川': ['横川駅'],
  '横川駅': ['横川'],
  '倉敷': ['倉敷市'],
  '倉敷市': ['倉敷'],
  '桑名': ['西桑名'],
  '西桑名': ['桑名'],
  '近鉄四日市': ['あすなろう四日市'],
  'あすなろう四日市': ['近鉄四日市'],
  '姫路': ['山陽姫路'],
  '山陽姫路': ['姫路'],
  '明石': ['山陽明石'],
  '山陽明石': ['明石'],
  '垂水': ['山陽垂水'],
  '山陽垂水': ['垂水'],
  '舞子': ['舞子公園'],
  '舞子公園': ['舞子'],
  '羽衣': ['東羽衣'],
  '東羽衣': ['羽衣'],
  '三条': ['三条京阪'],
  '三条京阪': ['三条'],
  '山科': ['京阪山科'],
  '京阪山科': ['山科'],
  '大津京': ['京阪大津京'],
  '京阪大津京': ['大津京'],
  '膳所': ['京阪膳所'],
  '京阪膳所': ['膳所'],
  '石山': ['京阪石山'],
  '京阪石山': ['石山'],
  '四条': ['烏丸'],
  '烏丸': ['四条'],
  '新今宮': ['新今宮駅前', '動物園前'],
  '新今宮駅前': ['新今宮', '動物園前'],
  '宇奈月温泉': ['宇奈月'],
  '宇奈月': ['宇奈月温泉'],
  '坂本比叡山口': ['ケーブル坂本'],
  'ケーブル坂本': ['坂本比叡山口'],
  '八瀬比叡山口': ['ケーブル八瀬'],
  'ケーブル八瀬': ['八瀬比叡山口'],
  '出雲市': ['電鉄出雲市'],
  '電鉄出雲市': ['出雲市'],
  '宮島口': ['広電宮島口'],
  '広電宮島口': ['宮島口'],
  '西広島': ['広電西広島'],
  '広電西広島': ['西広島'],
  '五日市': ['広電五日市'],
  '広電五日市': ['五日市'],
  '王寺': ['新王寺'],
  '新王寺': ['王寺'],
  '田原本': ['西田原本'],
  '西田原本': ['田原本'],
  '生駒': ['鳥居前'],
  '鳥居前': ['生駒'],
  '神戸': ['高速神戸', 'ハーバーランド'],
  '高速神戸': ['神戸', 'ハーバーランド'],
  '湊川': ['湊川公園'],
  '湊川公園': ['湊川'],
};

// 同一駅名（および隣接接続異名駅）を持つ近接他路線の乗換駅候補リストを取得
export function getAlternateStations(
  station: Station | null | undefined
): { station: Station; lineName: string }[] {
  if (!station) return [];
  const aliasSet = new Set(ADJACENT_STATION_ALIASES[station.name] || []);
  const results: { station: Station; lineName: string }[] = [];
  for (const line of getAllLines()) {
    if (line.id !== station.lineId) {
      const found = line.stations.find((s) => {
        if (s.name !== station.name && !aliasSet.has(s.name)) return false;
        // 全国の同名異駅（例: 新潟県の新井駅と兵庫県のJR播但線新井駅）の誤結合を防ぐため近接1km以内のみ対象とする
        const dLatKm = (s.lat - station.lat) * 111;
        const dLngKm = (s.lng - station.lng) * 91;
        return Math.hypot(dLatKm, dLngKm) <= 1.0;
      });
      if (found) {
        results.push({ station: found, lineName: line.name });
      }
    }
  }
  return results;
}
