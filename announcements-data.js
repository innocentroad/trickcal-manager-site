                                            
(function initAnnouncementData(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.TRICKCAL_ANNOUNCEMENT_DATA = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createAnnouncementDataApi() {
  'use strict';

  const ALLOWED_PROFILES = new Set(['new', 'legacy']);
  const ALLOWED_CTA = new Set(['migration-guide', null]);
  const ARTICLES = Object.freeze([
    Object.freeze({
      id: '20270101-feature-bingo-search',
      date: '2027-01-01',
      autoUntil: '2027-01-07',
      title: 'ビンゴ探索のおすすめ配置を改善',
      barTitle: 'ビンゴ探索を改善',
      summary: '手元の形と保管中の形を両方比較し、少ない消費で目標に届く配置を探しやすくしました。',
      body: Object.freeze([
        '先読みで次の形が横に偏っていた問題を修正しました。設定した出現率に応じて、次に出る可能性のあるすべての形を考慮します。',
        '終盤では、より多くのマスが残っている段階から、目標までの消費を詳しく計算します。',
        '「評価の詳細」で、目標までの推定追加消費と、抽選によるばらつきの目安を確認できます。'
      ]),
      category: 'feature',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20270101-game-data-ran',
      date: '2027-01-01',
      autoUntil: '2027-01-07',
      title: 'ランと愛用スペルを追加',
      barTitle: 'ランと愛用スペルを追加',
      summary: '使徒「ラン」と愛用スペル「ランの精巧な剣術」を追加しました。',
      body: Object.freeze([
        'ダメージ計算では、高学年スキル「一掃狩り」の4発合計と、最初の3発・最後の1発の内訳を確認できます。',
        '愛用Lv1でウェーブ開始時に付与する「狼の印」は、暫定的に低学年スキルと同じ効果として計算します。'
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261226-game-data-butter-aside',
      date: '2026-12-26',
      autoUntil: '2027-01-01',
      title: 'バターのアサイドを追加',
      barTitle: 'バターのアサイドを追加',
      summary: 'バターのアサイド「初めての友達」を追加しました。',
      body: Object.freeze([
        'ステータス管理の「アサイド」で、A1〜A3の効果と育成時のステータスを確認できます。'
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261217-game-data-opal',
      date: '2026-12-17',
      autoUntil: '2026-12-23',
      title: 'オパールと愛用遺物を追加',
      barTitle: 'オパールと愛用遺物を追加',
      summary: '使徒「オパール」と愛用遺物「オパールのキラキラの日傘」を追加しました。',
      body: Object.freeze([
        'ステータス管理でオパールの育成状態を設定できます。スキルやアサイドの効果も使徒データで確認できます。'
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261211-feature-pvp-deadline',
      date: '2026-12-11',
      autoUntil: '2026-12-17',
      title: 'PvP順位ナビに到達プランを追加',
      barTitle: 'PvP順位ナビに到達プランを追加',
      summary: '最短ルートに加えて、指定した日数と使える戦闘数に合わせたおすすめ順位を確認できます。',
      body: Object.freeze([
        '「最短 ○戦」を開くと、到達までの日数を選べます。今日の残り無料回数を指定でき、エリーフ補充は選んだ回数だけ加算します。',
        'おすすめの相手が出る目安を、順位帯ごとの実測に基づく暫定モデルで見直しました。出現率は今の順位で相手が見つかる目安です。',
        '到達プランの設定と残り戦闘数は、同じブラウザーで再読み込みしても引き継がれます。'
      ]),
      category: 'feature',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261210-game-data-velvet-aside',
      date: '2026-12-10',
      autoUntil: '2026-12-16',
      title: 'ベルベットのアサイドを追加',
      barTitle: 'ベルベットのアサイドを追加',
      summary: 'ベルベットのアサイド「魔女の女王ベルベット」を追加しました。',
      body: Object.freeze([
        'ステータス管理の「アサイド」で、A1〜A3の効果と育成時のステータスを確認できます。'
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261205-feature-dps-expansion',
      date: '2026-12-05',
      autoUntil: '2026-12-10',
      title: 'DPSβ対応の拡充',
      barTitle: 'DPSβ対応の拡充',
      summary: 'グウィン・ポラン・リオンの単体DPSβに暫定対応し、編成効果も追加しました。',
      body: Object.freeze([
        '前回のお知らせ以降、グウィン・ポラン・リオンの単体DPSβに暫定対応しました。',
        'リオンは審判のスタックとハンコの追撃を計算します。編成にいる場合も、愛用遺物のミニハンコ命中後に敵の被ダメージ量増加を反映します。',
        'スピッキー（メイド）は編成効果を拡充しました。愛用遺物による味方の物理・魔法攻撃力増加と、キャンディによる敵の被ダメージ量増加を、命中に合わせて反映します。',
        'DPSβの編成効果設定を整理し、範囲や受取条件を指定できる効果を追加しました。一部の支援効果は、支援役のスキル発動時刻を自動で推定します。',
        '一部の命中時刻や状態の持続は暫定です。リオンのA2反撃など、未対応の効果もあります。'
      ]),
      category: 'feature',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261203-game-data-lion',
      date: '2026-12-03',
      autoUntil: '2026-12-09',
      title: 'リオンと専用遺物を追加・好感度の反映を修正',
      barTitle: 'リオン追加・好感度の反映を修正',
      summary: 'リオンと専用遺物「リオンのスフィンクスハンマー」を追加しました。',
      body: Object.freeze([
        'リオンの育成・装備・ボード・スキル・アサイド・アルバイトのデータを追加しました。',
        '好感度Lv2以上で、一部の好感度によるステータス上昇が反映されない不具合を修正しました。'
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261121-feature-pvp-guidance',
      archived: true,
      autoUntil: '2026-11-27',
      date: '2026-11-21',
      title: 'PvP順位ナビ・ボードプレビューなどを更新',
      barTitle: 'PvP順位ナビ・ボードプレビューを更新',
      summary: 'PvP順位ナビにおすすめ順位を追加し、ボードプレビューの使徒を画像から選べるようにしました。',
      body: Object.freeze([
        '勝った後の挑戦も考慮し、最短戦数を維持しながら相手を探しやすい範囲を案内します。',
        '確率表示から引き直し回数を1〜15回に変更できます。初期設定は5回です。',
        '現在順位は保存され、＋／−の長押しで連続調整できます。スマホの分割表示でも使いやすいように画面を整理しました。',
        'ボードプレビューでは、画像の一覧から使徒を選び、種族とボード種別で絞り込めます。ステータス管理の使徒選択では、カードの星と名前の位置を揃えました。',
        'スピッキー(メイド)の単体DPSβに暫定対応しました。強化攻撃の倍率配分や一部の命中時刻に暫定値を使っています。',
        'ダメージ計算で、物理・魔法攻撃力の倍率に、強化と弱体を合算した後で20%の下限を適用します。'
      ]),
      category: 'feature',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261119-game-data-speaki-maid',
      archived: true,
      date: '2026-11-19',
      title: 'スピッキー(メイド)とRank10装備を更新',
      barTitle: 'スピッキー(メイド)・Rank10装備を更新',
      summary: 'スピッキー(メイド)と専用遺物を追加し、Rank10装備を実装後のデータに更新しました。',
      body: Object.freeze([
        'スピッキー(メイド)の育成・ボード・スキル・アサイド・アルバイトのデータを追加しました。',
        '専用遺物「クレープの壊れた掃除機」を追加しました。DPSβに対応済みの使徒では、低学年スキル使用時のSP回復も計算に反映されます。',
        'Rank10装備の名称・能力値・使徒ごとの装備設定を実装後のデータに更新しました。',
        '進軍の敵データとダメージ計算で、微辛34-10まで選択できるようにしました。'
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261112-game-data-rohne-stage-enemies',
      archived: true,
      autoUntil: '2026-11-18',
      date: '2026-11-12',
      title: 'ローネのアサイドと進軍・世界樹の敵データを追加',
      barTitle: 'ローネのアサイド・進軍と世界樹の敵を追加',
      summary: 'ローネのアサイドを追加し、進軍・世界樹採掘基地の敵をダメージ計算と敵データで選べるようにしました。',
      body: Object.freeze([
        'ローネのアサイド「あの頃のトンカツ」を追加しました。能力値、A1～A3の効果とアイコンに対応しました。',
        'ダメージ計算のモンスター選択に「進軍」「世界樹採掘基地」を追加しました。進軍では難易度・ワールド・ステージ・ウェーブ・敵強度、世界樹採掘基地では性格・階層・敵強度を選んで比較できます。',
        '敵データでもステージ・階層ごとのステータス、攻撃倍率、特徴を確認できます。進軍ではワールド内のステージを一覧で表示し、各ステージのウェーブを開閉できます。',
        '選択したステージに登場しないモンスターも候補に含まれます。特徴の一部は説明表示のみの対応です。'
      ]),
      relatedLinks: Object.freeze([
        Object.freeze({
          label: '解説note：進軍と世界樹採掘の敵ステータス予測',
          url: 'https://note.com/innocentroad/n/n9b8d7e1b2753'
        })
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261106-feature-ef-grade',
      archived: true,
      date: '2026-11-06',
      title: 'エーリアスフロンティアの学年調整に対応',
      barTitle: 'ダメージ計算の学年調整に対応',
      summary: 'エーリアスフロンティアの敵を選んだ場合も、学年を変更できるようにしました。',
      body: Object.freeze([
        'ダメージ計算の「学年」で、エーリアスフロンティアの標準の4年生から5年生・6年生へ変更できます。',
        'エピカの愛用スペルなどで学年が上がった場合の比較に利用できます。'
      ]),
      category: 'feature',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261105-game-data-polan',
      archived: true,
      date: '2026-11-05',
      title: 'ポランと専用遺物を追加',
      barTitle: 'ポランと専用遺物を追加',
      summary: 'ポランと「ポランの制服帽子」のデータを追加しました。',
      body: Object.freeze([
        'ポランの育成・装備・ボード・スキル・アサイドのデータを追加しました。',
        '専用遺物「ポランの制服帽子」と愛用効果、アルバイトの仕事・休息素材を追加しました。'
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261031-feature-apostle-bulk-settings',
      archived: true,
      date: '2026-10-31',
      title: '使徒設定・全体ボードの一覧操作を改善',
      barTitle: '一覧の一括変更・絞り込みを追加',
      summary: 'SLv・装備の一括変更、並び順の記憶、全体ボードの未塗り絞り込みに対応しました。',
      body: Object.freeze([
        '使徒設定では各使徒の「SLv」「装備」見出しから、SLvのLv4・Lv7・MAX、装備の「なし」・+0～+5を一括適用できます。',
        '変更はすぐ反映され、まとめて取り消し・やり直しできます。個別設定も引き続き利用できます。育成値を変えても使徒の一覧位置は維持されます。',
        '全体ボードに「未塗り優先」「未塗りのみ」を追加しました。現在選択中のボード階層・ステータス条件に合う特殊マスを基準に表示します。',
        'Manager内の各画面で選んだ並び順は、再読み込み後も保持されます。対象は全体ボード・一括設定・Rank／好感度／アサイド一覧・使徒選択・編成時の使徒選択です。',
        '検索文字列や絞り込み条件は保存されません。'
      ]),
      category: 'feature',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: '20261101-game-data-rank10-equipment-estimate',
      archived: true,
      date: '2026-11-01',
      title: 'Rank10装備の予想データを追加',
      barTitle: 'Rank10装備を追加（数値は予想値）',
      summary: 'Rank10装備を選択できるようになりました。数値は予想値です。',
      body: Object.freeze([
        'Rank10装備のデータを追加しました。装備Rankを10に設定すると確認できます。',
        '装備の数値はゲーム内で確認する前の予想値です。実際の数値と異なる可能性があります。'
      ]),
      category: 'game-data',
      profiles: Object.freeze(['new']),
      autoRevision: '1',
      cta: null
    }),
    Object.freeze({
      id: 'migration-file-first-20260914',
      date: '2026-09-14',
      title: '新サイトへの移行のお知らせ',
      barTitle: '新サイトへの移行について',
      summary: '旧サイトの通常画面は新サイトへ自動転送されます。保存データは「旧データを引き継ぐ」から移行してください。',
      body: Object.freeze([
        '旧サイトの通常画面は、新サイト trickcal.irlab.dev へ自動転送されるようになりました。',
        '保存データは自動では引き継がれません。',
        '「旧データを引き継ぐ」から、旧サイトの専用ページで転送またはバックアップ保存を選べます。',
        '移行済み・初めて利用する方は操作不要です。',
        '旧サイトのデータは残りますが、読み込み先の対象データは上書きされます。'
      ]),
      profileCopy: Object.freeze({
        legacy: Object.freeze({
          title: '新サイトへの移行のお知らせ',
          barTitle: '新サイトへの移行について',
          summary: '旧サイトの通常画面は新サイトへ自動転送されます。保存データは「旧データを引き継ぐ」から移行してください。',
          body: Object.freeze([
            '旧サイトの通常画面は、新サイト trickcal.irlab.dev へ自動転送されるようになりました。',
            '保存データは自動では引き継がれません。',
            '「旧データを引き継ぐ」から、旧サイトの専用ページで転送またはバックアップ保存を選べます。',
            '移行済み・初めて利用する方は操作不要です。',
            '旧サイトのデータは残りますが、読み込み先の対象データは上書きされます。'
          ])
        }),
        new: Object.freeze({
          title: '旧サイトの保存データを引き継ぐ',
          barTitle: '旧サイトの保存データを引き継ぐ',
          summary: '旧サイトの通常画面は新サイトへ自動転送されます。保存データは「旧データを引き継ぐ」から移行してください。',
          body: Object.freeze([
            '旧サイトの通常画面は、このサイトへ自動転送されるようになりました。',
            '保存データは自動では引き継がれません。',
            '「旧データを引き継ぐ」から、旧サイトの専用ページで転送またはバックアップ保存を選べます。',
            '移行済み・初めて利用する方は操作不要です。',
            '旧サイトのデータは残りますが、読み込み先の対象データは上書きされます。'
          ])
        })
      }),
      category: '移行案内',
      profiles: Object.freeze(['new', 'legacy']),
      autoRevision: '1',
      cta: 'migration-guide'
    })
  ]);

  function isValidDate(value) {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
  }

  function validateArticle(article, index) {
    const label = `article[${index}]`;
    if (!article || typeof article !== 'object' || Array.isArray(article)) return `${label} is not an object`;
    if (typeof article.id !== 'string' || !article.id.trim()) return `${label}.id is required`;
    if (!isValidDate(article.date)) return `${label}.date is invalid`;
    if (article.archived !== undefined && typeof article.archived !== 'boolean') return `${label}.archived is invalid`;
    if (article.autoUntil !== undefined && (!isValidDate(article.autoUntil)
      || !Number.isFinite(Date.parse(`${article.autoUntil}T00:00:00+09:00`))
      || article.autoUntil < article.date)) return `${label}.autoUntil is invalid`;
    if (typeof article.title !== 'string' || !article.title.trim()) return `${label}.title is required`;
    if (article.barTitle !== undefined
      && (typeof article.barTitle !== 'string' || !article.barTitle.trim())) return `${label}.barTitle is invalid`;
    if (typeof article.summary !== 'string' || !article.summary.trim()) return `${label}.summary is required`;
    if (!Array.isArray(article.body) || !article.body.length
      || article.body.some(paragraph => typeof paragraph !== 'string' || !paragraph.trim())) {
      return `${label}.body is invalid`;
    }
    if (article.relatedLinks !== undefined) {
      if (!Array.isArray(article.relatedLinks)) return `${label}.relatedLinks is invalid`;
      for (const link of article.relatedLinks) {
        if (typeof link?.label !== 'string' || !link.label.trim()
          || typeof link.url !== 'string') return `${label}.relatedLinks is invalid`;
        try {
          const url = new URL(link.url);
          if (url.protocol !== 'https:' || url.username || url.password) return `${label}.relatedLinks is invalid`;
        } catch (_) { return `${label}.relatedLinks is invalid`; }
      }
    }
    if (!Array.isArray(article.profiles) || !article.profiles.length
      || article.profiles.some(profile => !ALLOWED_PROFILES.has(profile))) {
      return `${label}.profiles is invalid`;
    }
    if (article.autoRevision !== undefined
      && (typeof article.autoRevision !== 'string' || !article.autoRevision.trim())) {
      return `${label}.autoRevision is invalid`;
    }
    if (article.profileCopy !== undefined) {
      if (!article.profileCopy || typeof article.profileCopy !== 'object' || Array.isArray(article.profileCopy)) {
        return `${label}.profileCopy is invalid`;
      }
      for (const profile of ['new', 'legacy']) {
        const copy = article.profileCopy[profile];
        if (!copy || typeof copy !== 'object'
          || typeof copy.title !== 'string' || !copy.title.trim()
          || typeof copy.barTitle !== 'string' || !copy.barTitle.trim()
          || typeof copy.summary !== 'string' || !copy.summary.trim()
          || !Array.isArray(copy.body) || !copy.body.length
          || copy.body.some(paragraph => typeof paragraph !== 'string' || !paragraph.trim())) {
          return `${label}.profileCopy.${profile} is invalid`;
        }
      }
    }
    if (!ALLOWED_CTA.has(article.cta === undefined ? null : article.cta)) return `${label}.cta is invalid`;
    return null;
  }

  function validateArticles(input) {
    if (!Array.isArray(input) || !input.length) return { ok: false, errors: ['articles must be a non-empty array'] };
    const errors = [];
    const ids = new Set();
    input.forEach((article, index) => {
      const error = validateArticle(article, index);
      if (error) errors.push(error);
      if (article?.id) {
        if (ids.has(article.id)) errors.push(`duplicate article id: ${article.id}`);
        ids.add(article.id);
      }
    });
    return errors.length ? { ok: false, errors } : { ok: true, errors: [] };
  }

  function normalizeProfile(profile) {
    return profile === 'legacy' ? 'legacy' : 'new';
  }

  function resolveArticle(article, profile = 'new') {
    const copy = article?.profileCopy?.[normalizeProfile(profile)];
    if (!copy) return article;
    return Object.freeze({
      ...article,
      title: copy.title,
      barTitle: copy.barTitle,
      summary: copy.summary,
      body: Object.freeze(copy.body.slice())
    });
  }

  function getArticles(profile = 'new', input = ARTICLES) {
    const normalizedProfile = normalizeProfile(profile);
    return input
      .filter(article => Array.isArray(article.profiles) && article.profiles.includes(normalizedProfile))
      .map(article => resolveArticle(article, normalizedProfile))
      .slice()
      .sort((left, right) => right.date.localeCompare(left.date) || right.id.localeCompare(left.id));
  }

  function getArticle(id, input = ARTICLES, profile = 'new') {
    const article = input.find(item => item.id === id) || null;
    return article ? resolveArticle(article, profile) : null;
  }

  function getArticleForProfile(id, profile = 'new', input = ARTICLES) {
    return getArticle(id, input, profile);
  }

  const validation = validateArticles(ARTICLES);
  if (!validation.ok) throw new Error(`Invalid announcement data: ${validation.errors.join(', ')}`);

  return Object.freeze({
    version: 1,
    articles: ARTICLES,
    validateArticles,
    getArticles,
    getArticle,
    getArticleForProfile,
    resolveArticle
  });
});
