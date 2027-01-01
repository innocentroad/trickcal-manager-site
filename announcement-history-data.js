                                                                             
                                                                                      
(function initAnnouncementHistoryData(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.TRICKCAL_ANNOUNCEMENT_HISTORY_DATA = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createAnnouncementHistoryData() {
  'use strict';

  const HISTORY = {
    schemaVersion: 1,
    source: 'user-provided-discord-announcements',
    entries: [
      {
        id: '20270101-feature-bingo-search',
        date: '2027-01-01',
        category: 'feature',
        title: 'ビンゴ探索のおすすめ配置を改善',
        items: [
          '次に出る形の予測が横に偏っていた問題を修正し、手元と保管中の両方から配置を比較するようにしました。',
          '終盤の計算範囲を広げ、「評価の詳細」に推定追加消費と抽選によるばらつきの目安をまとめました。'
        ]
      },
      {
        id: '20270101-game-data-ran',
        date: '2027-01-01',
        category: 'game-data',
        title: 'ランと愛用スペルを追加',
        items: [
          '使徒「ラン」の育成データ・スキル・アサイドと、愛用スペル「ランの精巧な剣術」を追加しました。',
          '高学年スキル「一掃狩り」は4発合計と内訳を確認できます。愛用Lv1の「狼の印」は低学年スキルと同じ効果として暫定対応しています。'
        ]
      },
      {
        id: '20261226-game-data-butter-aside',
        date: '2026-12-26',
        category: 'game-data',
        title: 'バターのアサイドを追加',
        items: ['バターのアサイド「初めての友達」に、A1〜A3の効果・育成データ・画像を追加しました。']
      },
      {
        id: '20261217-game-data-opal',
        date: '2026-12-17',
        category: 'game-data',
        title: 'オパールと愛用遺物を追加',
        items: ['使徒「オパール」の育成データ・スキル・アサイドと、愛用遺物「オパールのキラキラの日傘」を追加しました。']
      },
      {
        id: '20261210-game-data-velvet-aside',
        date: '2026-12-10',
        category: 'game-data',
        title: 'ベルベットのアサイドを追加',
        items: ['ベルベットのアサイド「魔女の女王ベルベット」と、A1〜A3の効果・育成データ・画像を追加しました。']
      },
      {
        id: '20261205-feature-dps-expansion',
        date: '2026-12-05',
        category: 'feature',
        title: 'DPSβ対応の拡充',
        items: [
          'グウィン・ポラン・リオンの単体DPSβに暫定対応しました。',
          'リオンのミニハンコによる被ダメージ量増加と、スピッキー（メイド）の愛用遺物による味方の攻撃力増加・キャンディによる敵の被ダメージ量増加を編成DPSβに追加しました。',
          'DPSβの編成効果設定を整理し、範囲や受取条件を指定できる効果を追加しました。一部の支援効果は、支援役のスキル発動時刻を自動で推定します。',
          '一部の命中時刻や状態の持続は暫定です。リオンのA2反撃など、未対応の効果もあります。'
        ]
      },
      { id: '20261203-game-data-lion', date: '2026-12-03', category: 'game-data', title: 'リオンと専用遺物を追加', items: ['リオンの育成・装備・ボード・スキル・アサイド・アルバイトと、専用遺物「リオンのスフィンクスハンマー」を追加しました。'] },
      { id: '20261203-fix-bond-stats', date: '2026-12-03', category: 'fix', title: '好感度によるステータス上昇の反映を修正', items: ['好感度Lv2以上で、一部の好感度によるステータス上昇が反映されない不具合を修正しました。'] },
      {
        id: '20261121-feature-manager-formation-upper-board',
        date: '2026-11-21',
        category: 'feature',
        title: '編成保存・装備操作・ボード塗り候補を更新',
        items: [
          '編成の上書きで名前・タグ・お気に入りを保持します。保存リストから名前とタグを編集できます。',
          'ステータス管理上部の「装備」からRankの変更や一括装備ができます。研究一覧のチェックから取得状況も変更できます。',
          'ボード塗り候補に上級マスを追加しました。上級くれよんが少ない順では、特級くれよんの消費が少ない候補を優先します。',
          'ダメージ計算の入力時の更新を軽くし、HP表示とシールド反映の状態を「計算」ボタンにまとめました。',
          '進軍の微辛ワールド33・34で選べるモンスターを追加しました。'
        ]
      },
      {
        id: '20261121-feature-pvp-guidance',
        date: '2026-11-21',
        category: 'feature',
        title: 'PvP順位ナビ・ボードプレビューなどを更新',
        items: [
          '目標順位までの最短戦数を表示し、その後の戦闘も考慮しておすすめの相手を案内します。',
          '確率表示から引き直し回数を1〜15回に変更できます。初期設定は5回です。',
          '現在順位を保存し、＋／−の長押しで連続調整できます。スマホの分割表示に合わせて画面を整理しました。',
          'ボードプレビューに画像で選べる使徒一覧と種族・ボード種別の絞り込みを追加しました。ステータス管理の使徒選択でカードの配置を調整しました。',
          'スピッキー(メイド)の単体DPSβに暫定対応し、ダメージ計算で攻撃力倍率の下限を20%にしました。'
        ]
      },
      {
        id: '20261119-game-data-speaki-maid',
        date: '2026-11-19',
        category: 'game-data',
        title: 'スピッキー(メイド)の追加・装備と進軍データの更新',
        items: [
          'スピッキー(メイド)の育成・ボード・スキル・アサイド・アルバイトと、専用遺物「クレープの壊れた掃除機」を追加しました。',
          'Rank10装備の名称・能力値・使徒ごとの装備設定を実装後のデータに更新しました。',
          '進軍の敵データとダメージ計算で、微辛34-10まで選択できるようにしました。'
        ]
      },
      { id: '20261114-feature-calc-usability', date: '2026-11-14', category: 'feature', title: 'ダメージ計算の使徒選択と効果表示を改善', items: ['編成が空の場合は使徒一覧から直接選択できます。「編成なし」を選ぶと、計算画面で読み込んだ編成を解除できます。', 'A1の戦闘時ステータス効果をまとめて表示するようにしました。各項目の数値と、個別ON／OFFが混在する設定は保持します。', '通常計算とDPSの通常命中で、攻撃力低下を反映した後の攻撃力の下限を1に揃えました。', 'お知らせをゲームデータ更新とサイト更新履歴へ整理しました。未読の更新案内は一定期間だけ初回表示し、データ移行の帯表示は終了しました。'] },
      { id: '20261112-game-data-rohne-aside', announcementId: '20261112-game-data-rohne-stage-enemies', date: '2026-11-12', category: 'game-data', title: 'ローネのアサイドを追加', items: ['ローネのアサイド「あの頃のトンカツ」の能力値、A1～A3の効果とアイコンを追加しました。'] },
      { id: '20261112-feature-stage-enemies', announcementId: '20261112-game-data-rohne-stage-enemies', date: '2026-11-12', category: 'feature', title: '進軍・世界樹の敵データと計算に対応', items: ['ダメージ計算のモンスター選択に「進軍」「世界樹採掘基地」を追加しました。進軍では難易度・ワールド・ステージ・ウェーブ・敵強度、世界樹では性格・階層・敵強度を選べます。', '敵データでは、ステージ・階層ごとのステータス、攻撃倍率、特徴を確認できます。進軍はワールド内のステージを一覧にし、ウェーブを開閉できます。', '選択したステージに登場しないモンスターも候補に含まれます。特徴の一部は説明表示のみの対応です。'], relatedLinks: [{ label: '解説note：進軍と世界樹採掘の敵ステータス予測', url: 'https://note.com/innocentroad/n/n9b8d7e1b2753' }] },
      { id: '20261106-feature-ef-grade', date: '2026-11-06', category: 'feature', title: 'エーリアスフロンティアの学年調整に対応', items: ['ダメージ計算の「学年」で、エーリアスフロンティアの標準の4年生から5年生・6年生へ変更できます。', 'エピカの愛用スペルなどで学年が上がった場合の比較に利用できます。'] },
      { id: '20261105-game-data-polan', date: '2026-11-05', category: 'game-data', title: 'ポランと専用遺物を追加', items: ['ポランの育成・装備・ボード・スキル・アサイドのデータを追加しました。', '専用遺物「ポランの制服帽子」と愛用効果、アルバイトの仕事・休息素材を追加しました。'] },
      { id: '20261101-game-data-rank10-equipment-estimate', date: '2026-11-01', category: 'game-data', title: 'Rank10装備の予想データを追加', items: ['Rank10装備を選択できるようにしました。装備Rankを10に設定すると確認できます。'], historicalNotes: ['追加時点の装備数値は予想値です。実際の数値と異なる可能性があります。'] },
      { id: '20261031-feature-apostle-bulk-settings', date: '2026-10-31', category: 'feature', title: '使徒設定・全体ボードの一覧操作を改善', items: ['使徒設定の「SLv」「装備」見出しから、SLvのLv4・Lv7・MAX、装備の「なし」・+0～+5を一括適用できます。まとめて取り消し・やり直しができ、個別設定も利用できます。育成値の変更中は一覧位置を維持します。', '全体ボードに、ボード階層・ステータス条件に合う特殊マスの「未塗り優先」「未塗りのみ」を追加しました。', '全体ボード・一括設定・Rank／好感度／アサイド一覧・使徒選択・編成時の使徒選択の並び順を、再読み込み後も保持します。検索文字列や絞り込み条件は保存しません。'] },
      { id: '20261027-fix-data-colors-navigation', date: '2026-10-27', category: 'fix', title: 'データ画面と共通メニューの表示を改善', items: ['データ画面のライトモードと、ボードプレビューのダークモードの色味を揃えました。', '使徒データ・ビンゴの上バーメニューのボタンサイズを修正しました。', 'ダメージ計算の遺物のはんだ表示を、小さな縁取り文字で右下に表示するようにしました。'] },
      { id: '20261027-fix-dps-monster-selection', date: '2026-10-27', category: 'fix', title: 'ダメージ計算・DPSβの表示と操作を改善', items: ['DPSβで高学年OFFなら計算できる構成では、高学年をOFFにして注意を表示するようにしました。', '通常計算からDPSβへ切り替えた際に結果が表示されない問題や、シーズンルール変更後に再計算されない問題を修正しました。', '表示だけの操作による不要な処理を減らし、シールド切替とDPSの注意表示が重ならないようにしました。', '敵の種類の「敵プリセット」を「モンスター」に変更しました。選択画面は上段にコンテンツ・難易度、下段にモンスターを配置しました。'] },
      { id: '20261027-feature-enemy-layout-stat-link', date: '2026-10-27', category: 'feature', title: '敵データ画面とダメージ計算の入力を改善', items: ['敵データはコンテンツと敵を選び、難易度別のステータスを表で見比べられるようになりました。フェーズは表の行から開閉できます。', '使徒のステータスに「ステ管理連携 ON／OFF」を追加しました。OFFでは手入力を使い、入力内容を自動で保持します。', 'シールド「込み／なし」は、下部のボタンを押すたびに切り替えられるようになりました。'] },
      { id: '20261023-feature-site-retirement', date: '2026-10-23', category: 'feature', title: '旧サイトの通常画面を新サイトへ転送', items: ['旧サイトの通常画面は新サイトへ自動転送されるようになりました。今後の更新は新サイトで行います。', '保存データは自動では移りません。重要なお知らせの「旧データを引き継ぐ」から、旧サイトの専用ページで転送またはバックアップ保存を選べます。', 'バックアップを保存するだけなら、新サイトのデータは変更されません。移行済み・初めて利用する方は操作不要です。'] },
      { id: '20261022-game-data-guin-enemies', date: '2026-10-22', category: 'game-data', title: 'グウィン・遺物と敵データを追加', items: ['グウィンと遺物「グウィンの小さなペンギンの友達」のゲームデータを追加しました。', 'グウィンのアサイド・ボード・アルバイト情報も追加しました。', 'エーリアスフロンティアのイサムレヨン・M.E.O.Wの敵データを追加しました。', 'グウィンのDPSβは未対応です。'] },
      { id: '20261021-feature-critical-check', date: '2026-10-21', category: 'feature', title: '会心チェックを追加', items: ['使徒・敵の戦闘時ステータスと強化値から、会心率・会心ダメージ率を確認できるツールを追加しました。', 'スペル・遺物の効果や編成からの読み込みにも対応しています。'] },
      { id: '20261016-feature-enemy-skills', date: '2026-10-16', category: 'feature', title: '敵スキル・多段攻撃の計算に対応', items: ['敵の技を選んで、攻撃の種類や倍率に応じた被ダメージを計算できるようになりました。', '対応する多段攻撃では、1発分・指定した命中数・全発分を切り替えられます。途中で倍率が変わる攻撃にも対応しています。', 'シールド込みの計算では、命中ごとにシールドを消費して残HPを確認できます。一部の技には未対応・未確認の部分があります。'] },
      { id: '20261015-game-data-kommy-swim', date: '2026-10-15', category: 'game-data', title: 'コミー（水着）のデータを追加', items: ['コミー（水着）の使徒・スキル・装備・ボード・アサイド情報を追加しました。', 'アルバイトの獲得素材を追加し、使徒と素材の双方向検索から確認できるようになりました。', 'コミー（水着）のDPSβは未対応です。'] },
      { id: '20261014-feature-shield-board-links', date: '2026-10-14', category: 'feature', title: 'シールドの概算・ボード候補への移動を追加', items: ['防御側でシールド「なし／込み」を切り替え、敵の1回の攻撃に対する残HPとシールドを比較できるようになりました。対応する装備・スキルの効果を一覧から選択できます。', '味方から受け取るシールドと祭司長の香炉にも一部対応しました。発動済み・受領済みとして選択する単発の概算です。', '全体ボードから「ボード塗り候補」を開けるようになりました。候補の使徒画像・名前から、該当する個別ボードへ移動できます。'] },
      { id: '20261014-feature-dps-board-candidates', date: '2026-10-14', category: 'feature', title: 'DPS対応の拡充・ボード塗り候補を追加', items: ['DPSβの対応使徒・愛用品・アサイド・編成効果を拡充しました。一部は暫定的な数値や挙動を使用しています。', '次元の衝突のシーズンルールを複数選択できるようにしました。', 'ツールに「ボード塗り候補」を追加しました。特殊マスまでの必要素材とルートを比較できます。管理中のボードや所持素材は変更しません。', 'DPSを閉じている間の処理負荷と、設定パネルが上下バーに隠れる表示を改善しました。'] },
      { id: '20261009-feature-global-board-editor', date: '2026-10-09', category: 'feature', title: '全体ボードから個別ボードを編集', items: ['全体ボードの使徒画像・名前から、その場で個別ボードを編集できるようになりました。', '絞り込みと並び順に沿って前後の使徒へ切り替えられます。階層の絞り込みを反映して開き、使徒切替時は表示階層を維持します。', '使徒切替時に下バーの表示が連動しない不具合を修正しました。'] },
      { id: '20261008-feature-enemy-selection-defense', date: '2026-10-08', category: 'feature', title: '敵の選択・表示と防御条件を改善', items: ['敵プリセットを検索・コンテンツ・敵名で絞って選べるようにしました。次元の敵を追加・更新し、段階の高い順に表示します。', '敵データ画面をコンパクトに整理し、スマホでは敵の選択を別画面で開けるようにしました。', '敵の物理・魔法属性を補完しました。攻撃の種類やシールドなど、未設定の防御条件は通常計算で手動指定できます。設定済みの敵属性・行動条件と矛盾する効果は適用しません。'] },
      { id: '20261008-fix-lethe-life-job', date: '2026-10-08', category: 'fix', title: 'レーテーのアルバイト素材表示を修正', items: ['レーテーのアルバイト獲得素材が、使徒一覧・素材からの逆引きに表示されない不具合を修正しました。'] },
      { id: '20261008-game-data-lethe-yomi-enemies', date: '2026-10-08', category: 'game-data', title: 'レーテー・ヨミのアサイドと敵データを追加', items: ['レーテーの使徒・スキル・装備・ボード情報と、ヨミのアサイド情報を追加しました。', 'R41リニュアの激辛を含むエーリアスフロンティアの敵ステータスを更新し、次元21段階のイサムレヨン・ケルベロスを追加しました。', '敵プリセットをコンテンツ・敵ごとに並べて探しやすくしました。'] },
      { id: '20261008-fix-damage-dps-precision', date: '2026-10-08', category: 'fix', title: 'ダメージ計算・DPSβの精度を改善', items: ['命中ごとのダメージや会心率の丸め処理、行動別補正と一部の効果・タイミング処理を見直しました。', '確認済みの使徒についてDPS対応を追加しました。使徒・構成によっては未対応があり、飛翔時間などを簡略化した計算も含みます。'] },
      { id: '20261005-feature-tools-history', date: '2026-10-05', category: 'feature', title: 'ツール追加と操作の取り消しを改善', items: ['ツールにビンゴ最善手探索とPvP順位ナビを追加しました。', 'ステータス管理の取り消し・やり直しを見直し、使徒や画面の移動と内容の変更を分けて戻せるようにしました。', '上部ナビとスマホのジャンプボタン表示を調整しました。'] },
      { id: '20261004-feature-master-power-calc', date: '2026-10-04', category: 'feature', title: 'ダメージ計算に教主の権能を追加', items: ['教主の権能を選択し、対応する与ダメージ・被ダメージ補正やDPSの攻撃速度・SP回復・高学年クールタイム補助を反映できるようになりました。権能自身の攻撃は集計しません。', 'DPS下バーに権能のOFF／AUTO切り替えを追加しました。AUTOは一定間隔で使用する仮定の計算です。', '計算画面にページ内移動を追加し、コインの数字表示を編成画面に揃えました。'] },
      { id: '20261004-fix-favorite-artifact-display', date: '2026-10-04', category: 'fix', title: '愛用遺物の表示を調整', items: ['編成で使徒に対応する愛用遺物を選んだ場合、黄色い囲みではなく専用の背景で表示するようにしました。'] },
      { id: '20261004-fix-dps-calculation', date: '2026-10-04', category: 'fix', title: 'DPSβの計算と処理を改善', items: ['リニュアの高学年効果、エピカのアサイドA2以上、モモの分身体などの計算を見直しました。', 'DPS計算の処理を軽量化しました。対応は暫定で、一部のタイミングや効果には仮定・未対応があります。ゲーム内の結果との完全一致を保証するものではありません。'] },
      { id: '20261004-feature-calc-settings', date: '2026-10-04', category: 'feature', title: '計算設定の保存・持ち出しを改善', items: ['計算設定をJSONファイルで書き出し・読み込みできるようにしました。', '新しい計算保存は結果キャッシュを含めず、比較時に設定から再計算します。旧保存は確認付きで軽量化できます。', '保存件数と容量不足時の案内を追加し、ステータス管理の重複キャッシュも減らしました。ブラウザの容量によっては件数上限前に保存できない場合があります。'] },
      { id: '20261002-game-data-epica-belita-aside', date: '2026-10-02', category: 'game-data', title: 'エピカ・ベリータのアサイドに対応', items: ['エピカ・ベリータのアサイド情報とステータス補正を追加しました。', 'エピカは敵が1体の場合の普通攻撃追加命中を通常ダメージ計算に反映しました。エピカのアサイドA2以上は未対応効果があるため、DPS計算結果を表示しません。'] },
      { id: '20261002-feature-life-job-material-search', date: '2026-10-02', category: 'feature', title: 'アルバイト素材と使徒の検索を追加', items: ['素材から関連使徒、使徒から素材を探せるようになりました。', '研究素材の詳細から、関連使徒を確認できるようになりました。'] },
      { id: '20260929-game-data-mystic-species', date: '2026-09-29', category: 'game-data', title: '種族名表記を統一', items: ['種族名「？？？」を「ミスティック」に変更しました。'] },
      { id: '20260927-feature-apostle-data', date: '2026-09-27', category: 'feature', title: '使徒データを比較しやすく改善', items: ['使徒データの表示をコンパクトにし、Rank全体効果を一覧で比較できるようにしました。', 'アサイド等級で魔法防御が表示されない問題を修正しました。'] },
      { id: '20260927-feature-research-materials', date: '2026-09-27', category: 'feature', title: '研究の段階別情報と素材計画を追加', items: ['研究の段階ごとの効果、必要素材、研究時間を確認できるようにしました。', '残りの研究に必要な素材数と製作ツリーを追加しました。', '所持素材数を登録し、不足する素材数を確認できます。'] },
      { id: '20260927-fix-stat-rounding', date: '2026-09-27', category: 'fix', title: 'ステータス計算の精度を改善', items: ['ステータス計算の小数処理と丸め処理を見直しました。従来と表示値が変わる場合があります。', '旧保存データに再計算が必要と表示された場合は、ステータス管理で該当する育成設定を確認し、必要な項目を再設定して保存してください。'] },
      { id: '20260926-fix-aside-combat-power', date: '2026-09-26', category: 'fix', title: 'アサイドのステータス・戦闘力計算を更新', items: ['アサイドのステータス計算と戦闘力の計算式・端数処理を見直しました。従来と表示値が変わる場合があります。', 'ダメージ計算で敵使徒の育成設定を変更したときに、ステータスがずれる問題を修正しました。', '更新前の保存データを読み込んだ際の、計算値の更新処理を修正しました。', '旧保存データに再計算が必要と表示された場合は、ステータス管理で該当スロットの育成設定を確認し、不足項目を再設定して保存してください。'] },
      { id: '20260925-fix-crit-profile', date: '2026-09-25', category: 'fix', title: '会心率上限とダークモード表示を修正', items: ['通常計算・DPS計算の会心率上限を80%から75%へ変更しました。下限5%と確定会心100%は変更していません。', 'ダークモードで一部使徒のプロフィール画像背景が明るいままになる問題を修正しました。'] },
      { id: '20260925-game-data', date: '2026-09-25', category: 'game-data', title: 'ジョアン・研究11／12段階・次元の敵データを追加', items: ['ジョアンとスペルカード「ジョアンの祈りの権能」を追加しました。通常ダメージ計算に対応しています。DPS計算は未対応です。', '研究11・12段階のデータを追加しました。', '次元の衝突16～21段階に、活発のサライグマ・ハットツムリ・リリ一を追加しました。既存のリリ一18段階のステータスも更新しました。', 'サライグマ・ハットツムリのスキル倍率は未設定です。'] },
      { id: '20260925-feature', date: '2026-09-25', category: 'feature', title: '性格選択と研究の取得順に対応', items: ['裏面など、使徒ごとに候補が異なる性格選択に対応しました。ジョアンは憂鬱・純粋から選択できます。', '研究の段階ごとに異なる取得順と到達回数に対応しました。'] },
      { id: '20260919-feature', date: '2026-09-19', category: 'feature', title: 'データメニュー・使徒データを追加', items: ['確認用のデータメニューを新設しました。', '使徒データの閲覧ページを追加しました。'] },
      { id: '20260918-feature', date: '2026-09-18', category: 'feature', title: '編成共有の画像保存を正式追加', items: ['編成共有に画像保存機能を正式追加しました。'] },
      { id: '20260918-fix', date: '2026-09-18', category: 'fix', title: '編成共有の画像表示を修正', items: ['編成共有で画像が表示されない不具合を修正しました。'] },
      { id: '20260917-game-data', date: '2026-09-17', category: 'game-data', title: 'エルフィン・ジェイドのアサイドに対応', items: ['エルフィン・ジェイドのアサイドに対応しました。'] },
      { id: '20260917-feature', date: '2026-09-17', category: 'feature', title: 'DPSβでスノキーに仮対応', items: ['DPSβでスノキーに仮対応しました。'] },
      { id: '20260916-feature', date: '2026-09-16', category: 'feature', title: '新ドメインへ移行', items: ['サイトを新ドメインへ移行しました。保存データの引き継ぎ方法は、重要なお知らせをご確認ください。'] },
      { id: '20260911-game-data', date: '2026-09-11', category: 'game-data', title: 'シェルム・バリエに対応', items: ['シェルム・バリエに対応しました。'] },
      { id: '20260911-feature', date: '2026-09-11', category: 'feature', title: '編成共有機能を追加', items: ['編成をURLで共有できるようになりました。'] },
      { id: '20260903-game-data', date: '2026-09-03', category: 'game-data', title: 'ギデオン・シルフィールのアサイドに対応', items: ['ギデオン・シルフィールのアサイドに対応しました。'] },
      { id: '20260903-feature', date: '2026-09-03', category: 'feature', title: 'DPSβの仮対応使徒を追加', items: ['DPSβでエピカ・ギデオン・シルフィールに仮対応しました。'] },
      { id: '20260829-game-data', date: '2026-08-29', category: 'game-data', title: '敵プリセットにエリフロのイサムレヨンを追加', items: ['敵プリセットにエリフロのイサムレヨンを追加しました。登録ステータスは敵データページでも確認できます。'], historicalNotes: ['敵スキル倍率は普通攻撃のみの対応として追加しました。'] },
      { id: '20260828-fix', date: '2026-08-28', category: 'fix', title: 'スマホでの表示崩れを修正', items: ['スマホでの表示崩れに対応し、結果表示などを変更しました。'] },
      { id: '20260827-game-data', date: '2026-08-27', category: 'game-data', title: 'ピラ関連に対応', items: ['ピラ関連に対応しました。'] },
      { id: '20260827-feature', date: '2026-08-27', category: 'feature', title: 'DPS表示のβテスト版を追加', items: ['一部の使徒を対象に、DPS表示のβテスト版を追加しました。', '攻撃速度などの評価や、ダメージ構成率の表示に対応しました。'], historicalNotes: ['攻撃タイミングなどに未対応の条件があり、精度に制限があるβ版として公開しました。'] },
      { id: '20260820-game-data', date: '2026-08-20', category: 'game-data', title: 'ブランセ・フリックルのアサイドに対応', items: ['ブランセ・フリックルのアサイドに対応しました。'] },
      { id: '20260813-game-data', date: '2026-08-13', category: 'game-data', title: 'アヤのアサイド・スペルカードなどを追加', items: ['アヤのアサイド、スペルカード「アヤの雪の花魔法」などを追加しました。'] },
      { id: '20260813-feature', date: '2026-08-13', category: 'feature', title: '比較対象の選択・ボード進捗グラフを追加', items: ['ダメージ計算の比較モードで、比較対象を選択できるようになりました。', '全体ボードの各使徒に達成率グラフを追加しました。', '個別ボードに詳細な進捗グラフなどを追加しました。'] },
      { id: '20260808-feature', date: '2026-08-08', category: 'feature', title: 'ダメージ比較機能・結果表示の切り替えを追加', items: ['現在の設定を比較基準として保存し、設定変更時のダメージ変動を確認できる機能を追加しました。', '結果の表示を、会心率・会心ダメージ量・基礎ダメージ係数で切り替えられるようになりました。', '従来のボード現在／予定による比較を、追加クレヨン%へ移動しました。', 'ダメージ計算の詳細情報の表示を変更しました。'] },
      { id: '20260806-game-data', date: '2026-08-06', category: 'game-data', title: 'カンナ・ナイアのアサイドを追加', items: ['カンナ・ナイアのアサイドを追加しました。'] },
      { id: '20260806-feature', date: '2026-08-06', category: 'feature', title: '複数タブの保存挙動・全体ボードの表記を改善', items: ['複数タブで開いた場合の保存状態の挙動を改善しました。', '全体ボードの現在の全体効果値の表記を変更しました。'] },
      { id: '20260730-game-data', date: '2026-07-30', category: 'game-data', title: 'ロレット関連を追加', items: ['ロレット関連を追加しました。'] },
      { id: '20260728-feature', date: '2026-07-28', category: 'feature', title: '敵データ・ボード閲覧機能を拡充', items: ['スマホでの表示を改善し、その他の表示も調整しました。', '敵データを閲覧できるようになりました。', 'ダメージ計算のPvP指定時に、挑戦範囲を計算できるようになりました。', '全体ボードで、特殊マス・上級マス・ステータス・ボードを指定した達成率や必要リソースなどの集計詳細を確認できるようになりました。', '全体ボードからボードプレビューへ移動できるようになりました。各使徒のボード確認や未実装パターンの生成に利用できます。'] },
      { id: '20260723-game-data', date: '2026-07-23', category: 'game-data', title: 'ルード関連を追加', items: ['ルード関連を追加しました。'] },
      { id: '20260723-feature', date: '2026-07-23', category: 'feature', title: '一括設定に使徒設定を追加', items: ['一括設定に使徒設定を追加しました。'] },
      { id: '20260719-feature', date: '2026-07-19', category: 'feature', title: 'PvPに仮対応', items: ['敵側に使徒を設定できるようになり、PvPに仮対応しました。'] },
      { id: '20260717-game-data', date: '2026-07-17', category: 'game-data', title: 'ダーヤ・ティグ関連と基礎データを更新', items: ['ダーヤ・ティグ関連を追加しました。', '強化攻撃確率などのデータを更新しました。'] },
      { id: '20260717-feature', date: '2026-07-17', category: 'feature', title: '戦闘力計算の精度・処理を改善', items: ['戦闘力の計算精度を向上しました。', '処理などを改善しました。'] },
      { id: '20260717-fix', date: '2026-07-17', category: 'fix', title: '不具合を修正', items: ['不具合を修正しました。'] },
      { id: '20260709-game-data', date: '2026-07-09', category: 'game-data', title: 'アリス・シーラのアサイドを追加', items: ['アリス・シーラのアサイドを追加しました。'] },
      { id: '20260709-feature', date: '2026-07-09', category: 'feature', title: '計算結果の保存・操作の取り消し／やり直しを追加', items: ['ダメージ計算に計算結果の保存機能を追加しました。', 'ステータス管理に操作の取り消し・やり直し（undo／redo）を追加しました。'] },
      { id: '20260707-feature', date: '2026-07-07', category: 'feature', title: '動作の重さを改善', items: ['重くなっていた処理を改善しました。'] },
      { id: '20260705-feature', date: '2026-07-05', category: 'feature', title: '戦闘力表示・編成のコイン枚数算出を追加', items: ['管理ツールで戦闘力を表示するようにしました。', '総戦闘力から編成のコイン枚数を求められるようにしました。'], historicalNotes: ['追加時点では、戦闘力に100前後の誤差がある旨を告知しました。'] },
      { id: '20260703-game-data', date: '2026-07-03', category: 'game-data', title: 'バロン関連を追加', items: ['バロン関連の使徒・アサイド・ボード・遺物を追加しました。'] },
      { id: '20260625-game-data', date: '2026-06-25', category: 'game-data', title: 'シオン・リム関連を追加', items: ['シオン・リム関連を追加しました。'] },
      { id: '20260625-feature', date: '2026-06-25', category: 'feature', title: '使徒管理ツールを追加・計算機と連動', items: ['使徒管理ツールを追加し、ダメージ計算機と連動させました。'], historicalNotes: ['更新時点では旧計算機も残していました。'] },
      { id: '20260618-game-data', date: '2026-06-18', category: 'game-data', title: 'リニュア関連を追加', items: ['リニュア関連を追加しました。'] },
      { id: '20260611-game-data', date: '2026-06-11', category: 'game-data', title: 'ルポ・ヘイリーのアサイド関連を追加', items: ['ルポ・ヘイリーのアサイド関連を追加しました。'], historicalNotes: ['普通攻撃ダメージ量の補正がかかる位置は不明のため、仮置きとして追加しました。'] },
      { id: '20260605-game-data', date: '2026-06-05', category: 'game-data', title: 'リスティ関連・敵プリセットを追加', items: ['リスティ関連を追加しました。', 'プリセットにR41リニュア・イサムレヨンを追加しました。'] },
      { id: '20260605-feature', date: '2026-06-05', category: 'feature', title: 'クレヨン比較にアサイド全体効果の選択を追加', items: ['クレヨン比較に、アサイド全体効果を選択する機能を追加しました。'] }
    ]
  };

  function validateEntries(input) {
    const errors = [];
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, errors: ['履歴データがobjectではありません'], entries: [] };
    }
    if (input.schemaVersion !== 1) errors.push('schemaVersionは1である必要があります');
    if (typeof input.source !== 'string' || !input.source.trim()) errors.push('sourceが必要です');
    if (!Array.isArray(input.entries)) errors.push('entriesはarrayである必要があります');
    const entries = Array.isArray(input.entries) ? input.entries : [];
    const ids = new Set();
    const allowedCategories = new Set(['game-data', 'feature', 'fix']);
    entries.forEach((entry, index) => {
      const label = `entries[${index}]`;
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
        errors.push(`${label}はobjectである必要があります`);
        return;
      }
      if (typeof entry.id !== 'string' || !entry.id.trim()) errors.push(`${label}.idが必要です`);
      else if (ids.has(entry.id)) errors.push(`${label}.idが重複しています: ${entry.id}`);
      else ids.add(entry.id);
      if (typeof entry.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date)
        || Number.isNaN(Date.parse(`${entry.date}T00:00:00Z`))
        || new Date(`${entry.date}T00:00:00Z`).toISOString().slice(0, 10) !== entry.date) {
        errors.push(`${label}.dateが実在するYYYY-MM-DDではありません`);
      }
      if (!allowedCategories.has(entry.category)) errors.push(`${label}.categoryが不正です`);
      if (typeof entry.title !== 'string' || !entry.title.trim()) errors.push(`${label}.titleが必要です`);
      if (entry.announcementId !== undefined
        && (typeof entry.announcementId !== 'string' || !entry.announcementId.trim())) {
        errors.push(`${label}.announcementIdが不正です`);
      }
      if (!Array.isArray(entry.items) || !entry.items.length
        || entry.items.some(item => typeof item !== 'string' || !item.trim())) {
        errors.push(`${label}.itemsは空でない文字列arrayである必要があります`);
      }
      if (entry.historicalNotes !== undefined
        && (!Array.isArray(entry.historicalNotes)
          || entry.historicalNotes.some(note => typeof note !== 'string' || !note.trim()))) {
        errors.push(`${label}.historicalNotesは空でない文字列arrayである必要があります`);
      }
      if (entry.relatedLinks !== undefined) {
        if (!Array.isArray(entry.relatedLinks)) errors.push(`${label}.relatedLinksが不正です`);
        else entry.relatedLinks.forEach(link => {
          try {
            const url = new URL(link?.url);
            if (typeof link?.label !== 'string' || !link.label.trim()
              || url.protocol !== 'https:' || url.username || url.password) throw new Error('invalid link');
          } catch (_) { errors.push(`${label}.relatedLinksが不正です`); }
        });
      }
    });
    const sorted = entries.map((entry, sourceIndex) => ({ entry, sourceIndex }))
      .filter(item => item.entry && typeof item.entry === 'object')
      .sort((left, right) => {
        const byDate = String(right.entry.date || '').localeCompare(String(left.entry.date || ''));
        return byDate || left.sourceIndex - right.sourceIndex;
      })
      .map(item => item.entry);
    return { ok: errors.length === 0, errors, entries: sorted };
  }

  return Object.freeze({
    schemaVersion: HISTORY.schemaVersion,
    source: HISTORY.source,
    entries: HISTORY.entries,
    validateEntries
  });
});
