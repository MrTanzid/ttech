import { Locale, DEFAULT_LOCALE } from './config'
import { ToolItem, CategoryItem } from '@/lib/tools/types'

export interface UiStrings {
  allTools: string
  categories: string
  guidesBlog: string
  about: string
  searchPlaceholder: string
  popularTools: string
  featuredTools: string
  freeAndInstant: string
  privateGuarantee: string
  tryToolNow: string
  viewAllInCategory: string
  exploreCategory: string
  openTool: string
  shareTool: string
  copyLink: string
  copied: string
  howToUseTitle: string
  faqTitle: string
  relatedToolsTitle: string
  clientSideBadge: string
  categoryHubTitle: string
  allCategoriesTitle: string
  footerTagline: string
  privacyPolicy: string
  termsOfService: string
  contactUs: string

  // Hero pillars
  pillarPrivacyTitle: string
  pillarPrivacyDesc: string
  pillarSpeedTitle: string
  pillarSpeedDesc: string
  pillarFreeTitle: string
  pillarFreeDesc: string

  // Tool detail page sections
  howToUseStep1Title: string
  howToUseStep1Desc: string
  howToUseStep2Title: string
  howToUseStep2Desc: string
  howToUseStep3Title: string
  howToUseStep3Desc: string
  aboutThisTool: string
  workedExampleLabel: string
  exampleInputLabel: string
  exampleOutputLabel: string
  standardsTitle: string
  standardsDisclaimer: string
  exploreMoreCategory: string
  browseAllCategoryTools: string
  relatedToolsSubtitle: string
  browseCategory: string
  sisterPlatformBadge: string
  sisterPlatformTitle: string
  sisterPlatformDesc: string
  sisterPlatformCta: string

  // Directory & Search
  directoryTitle: string
  directorySubtitle: string
  sortPopular: string
  sortNameAsc: string
  sortNameDesc: string
  filterAll: string
  showingResults: string
  resetCategoryFilter: string
  noToolsFound: string
  noToolsFoundDesc: string
  resetAllFilters: string

  // Category page
  toolsAvailable: string
  alphabeticalAndPopular: string
  faqPrivateQuestion: string
  faqPrivateAnswer: string
  faqMobileQuestion: string
  faqMobileAnswer: string
  lookingForElse: string
  browseAllCategories: string
}

export const UI_TRANSLATIONS: Record<Locale, UiStrings> = {
  en: {
    allTools: 'All Tools',
    categories: 'Categories',
    guidesBlog: 'Guides & Blog',
    about: 'About',
    searchPlaceholder: 'Search 433 online tools...',
    popularTools: 'Popular Tools',
    featuredTools: 'Featured Tools',
    freeAndInstant: '100% Free & Instant Online',
    privateGuarantee: 'Zero server uploads. Runs 100% client-side in your browser.',
    tryToolNow: 'Use Tool Now',
    viewAllInCategory: 'View all tools in this category',
    exploreCategory: 'Explore Category',
    openTool: 'Open Tool',
    shareTool: 'Share Tool',
    copyLink: 'Copy Link',
    copied: 'Copied!',
    howToUseTitle: 'How to Use This Tool',
    faqTitle: 'Frequently Asked Questions',
    relatedToolsTitle: 'Related Tools',
    clientSideBadge: 'Client-Side & Private',
    categoryHubTitle: 'Browse Tools by Category',
    allCategoriesTitle: 'All Tool Categories',
    footerTagline: 'Fast, secure, private online tools for everyone.',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    contactUs: 'Contact Us',

    pillarPrivacyTitle: '100% Client-Side Privacy',
    pillarPrivacyDesc: 'Files and data never leave your device.',
    pillarSpeedTitle: 'Instant In-Browser Speed',
    pillarSpeedDesc: 'Zero network latency or server queues.',
    pillarFreeTitle: 'No Account Required',
    pillarFreeDesc: '100% free with unlimited daily usage.',

    howToUseStep1Title: 'Enter your parameters',
    howToUseStep1Desc: 'Type, paste, or select your input values above.',
    howToUseStep2Title: 'View instant results',
    howToUseStep2Desc: 'Calculations update in real time as you change values.',
    howToUseStep3Title: 'Copy or export',
    howToUseStep3Desc: 'Click copy, download, or print to use your results immediately.',
    aboutThisTool: 'About this Tool',
    workedExampleLabel: 'Worked Example',
    exampleInputLabel: 'Input:',
    exampleOutputLabel: 'Output:',
    standardsTitle: 'Calculation Standards',
    standardsDisclaimer: 'For tax, legal, or medical advice, consult certified professionals.',
    exploreMoreCategory: 'Explore More in',
    browseAllCategoryTools: 'Browse all tools in',
    relatedToolsSubtitle: 'Explore additional utilities in this category',
    browseCategory: 'Browse category',
    sisterPlatformBadge: 'Sister Platform',
    sisterPlatformTitle: 'Need to Shorten or Brand URLs?',
    sisterPlatformDesc: 'Use TLink (tlink.bond) to generate branded short links, track live click metrics, and export high-res QR codes.',
    sisterPlatformCta: 'Shorten Links on TLink ↗',

    directoryTitle: 'Tools Directory',
    directorySubtitle: 'Browse our complete catalog of 433 free utilities. Search by keyword or filter by category to find the right tool for your task.',
    sortPopular: 'Sort: Most Popular',
    sortNameAsc: 'Sort: Name (A to Z)',
    sortNameDesc: 'Sort: Name (Z to A)',
    filterAll: 'All',
    showingResults: 'Showing',
    resetCategoryFilter: 'Reset category filter',
    noToolsFound: 'No tools found matching your criteria',
    noToolsFoundDesc: 'Try adjusting your search query or removing the category filter.',
    resetAllFilters: 'Reset All Filters',

    toolsAvailable: 'Tools Available',
    alphabeticalAndPopular: 'Alphabetical & Popular',
    faqPrivateQuestion: 'Are these tools private and secure?',
    faqPrivateAnswer: 'Yes. All calculations and operations execute entirely inside your local web browser. Your data is never uploaded to any server.',
    faqMobileQuestion: 'Can I use these tools on mobile devices?',
    faqMobileAnswer: 'Every tool is fully responsive and optimized for smartphones, tablets, laptops, and desktop computers.',
    lookingForElse: 'Looking for something else?',
    browseAllCategories: 'Browse all 15 categories'
  },
  es: {
    allTools: 'Todas las herramientas',
    categories: 'Categorías',
    guidesBlog: 'Guías y Blog',
    about: 'Acerca de',
    searchPlaceholder: 'Buscar entre 433 herramientas...',
    popularTools: 'Herramientas populares',
    featuredTools: 'Herramientas destacadas',
    freeAndInstant: '100% Gratis e Instantáneo en línea',
    privateGuarantee: 'Sin subidas al servidor. Funciona 100% en tu navegador de forma privada.',
    tryToolNow: 'Usar herramienta ahora',
    viewAllInCategory: 'Ver todas las herramientas en esta categoría',
    exploreCategory: 'Explorar categoría',
    openTool: 'Abrir herramienta',
    shareTool: 'Compartir herramienta',
    copyLink: 'Copiar enlace',
    copied: '¡Copiado!',
    howToUseTitle: 'Cómo usar esta herramienta',
    faqTitle: 'Preguntas frecuentes',
    relatedToolsTitle: 'Herramientas relacionadas',
    clientSideBadge: 'Privado y en tu navegador',
    categoryHubTitle: 'Explorar herramientas por categoría',
    allCategoriesTitle: 'Todas las categorías',
    footerTagline: 'Herramientas en línea rápidas, seguras y privadas para todos.',
    privacyPolicy: 'Política de privacidad',
    termsOfService: 'Términos de servicio',
    contactUs: 'Contacto',

    pillarPrivacyTitle: '100% Privacidad en tu navegador',
    pillarPrivacyDesc: 'Tus archivos y datos nunca salen de tu dispositivo.',
    pillarSpeedTitle: 'Velocidad instantánea',
    pillarSpeedDesc: 'Sin latencia de red ni colas de espera en el servidor.',
    pillarFreeTitle: 'Sin necesidad de cuenta',
    pillarFreeDesc: '100% gratuito con uso ilimitado todos los días.',

    howToUseStep1Title: 'Ingresa tus parámetros',
    howToUseStep1Desc: 'Escribe, pega o selecciona tus valores en el formulario superior.',
    howToUseStep2Title: 'Visualiza resultados al instante',
    howToUseStep2Desc: 'Los cálculos se actualizan en tiempo real conforme ajustas los valores.',
    howToUseStep3Title: 'Copia o descarga',
    howToUseStep3Desc: 'Haz clic en copiar o descargar para utilizar tus resultados de inmediato.',
    aboutThisTool: 'Acerca de esta herramienta',
    workedExampleLabel: 'Ejemplo práctico',
    exampleInputLabel: 'Entrada:',
    exampleOutputLabel: 'Resultado:',
    standardsTitle: 'Estándares de cálculo',
    standardsDisclaimer: 'Para asesoramiento fiscal, legal o médico, consulte a profesionales certificados.',
    exploreMoreCategory: 'Explora más en',
    browseAllCategoryTools: 'Ver todas las herramientas de',
    relatedToolsSubtitle: 'Descubre más utilidades relacionadas en esta categoría',
    browseCategory: 'Ver categoría',
    sisterPlatformBadge: 'Plataforma hermana',
    sisterPlatformTitle: '¿Necesitas acortar o personalizar enlaces?',
    sisterPlatformDesc: 'Utiliza TLink (tlink.bond) para acortar enlaces, medir clics en tiempo real y generar códigos QR de alta resolución.',
    sisterPlatformCta: 'Acortar enlaces en TLink ↗',

    directoryTitle: 'Directorio de herramientas',
    directorySubtitle: 'Explora nuestro catálogo completo de 433 herramientas gratuitas. Busca por palabra clave o filtra por categoría.',
    sortPopular: 'Ordenar: Más populares',
    sortNameAsc: 'Ordenar: Nombre (A a Z)',
    sortNameDesc: 'Ordenar: Nombre (Z a A)',
    filterAll: 'Todas',
    showingResults: 'Mostrando',
    resetCategoryFilter: 'Restablecer filtro de categoría',
    noToolsFound: 'No se encontraron herramientas con esos criterios',
    noToolsFoundDesc: 'Prueba ajustando tu búsqueda o eliminando el filtro de categoría.',
    resetAllFilters: 'Restablecer todos los filtros',

    toolsAvailable: 'herramientas disponibles',
    alphabeticalAndPopular: 'Alfabético y popular',
    faqPrivateQuestion: '¿Son estas herramientas privadas y seguras?',
    faqPrivateAnswer: 'Sí. Todos los cálculos y procesos se ejecutan 100% dentro de tu navegador web. Tus datos nunca se envían ni se guardan en ningún servidor.',
    faqMobileQuestion: '¿Puedo usar estas herramientas en el móvil?',
    faqMobileAnswer: 'Cada herramienta es completamente responsiva y está optimizada para smartphones, tablets y ordenadores.',
    lookingForElse: '¿Buscas otra categoría?',
    browseAllCategories: 'Ver las 15 categorías'
  },
  ja: {
    allTools: 'すべてのツール',
    categories: 'カテゴリー',
    guidesBlog: 'ガイド＆ブログ',
    about: '概要',
    searchPlaceholder: '433種類のツールを検索...',
    popularTools: '人気のツール',
    featuredTools: 'おすすめのツール',
    freeAndInstant: '100% 無料・即時オンライン実行',
    privateGuarantee: 'サーバーへのアップロードなし。ブラウザ内で100%安全に処理されます。',
    tryToolNow: '今すぐツールを使う',
    viewAllInCategory: 'このカテゴリーの全ツールを見る',
    exploreCategory: 'カテゴリーを見る',
    openTool: 'ツールを開く',
    shareTool: 'ツールを共有',
    copyLink: 'リンクをコピー',
    copied: 'コピー完了！',
    howToUseTitle: 'ツールの使い方',
    faqTitle: 'よくある質問',
    relatedToolsTitle: '関連するツール',
    clientSideBadge: 'ブラウザ内完結・安心プライバシー',
    categoryHubTitle: 'カテゴリーからツールを探す',
    allCategoriesTitle: 'すべてのツールカテゴリー',
    footerTagline: '誰でも素早く、安全に、プライベートに使えるオンライン便利ツール。',
    privacyPolicy: 'プライバシーポリシー',
    termsOfService: '利用規約',
    contactUs: 'お問い合わせ',

    pillarPrivacyTitle: '完全ブラウザ内完結のプライバシー',
    pillarPrivacyDesc: 'ファイルやデータが外部サーバーへ送信されることはありません。',
    pillarSpeedTitle: '待ち時間ゼロの即時実行',
    pillarSpeedDesc: 'ネットワーク待機やサーバーの順番待ちなしで即座に結果が出ます。',
    pillarFreeTitle: '会員登録・ログイン不要',
    pillarFreeDesc: '完全無料で毎日制限なく自由にご利用いただけます。',

    howToUseStep1Title: '数値を入力',
    howToUseStep1Desc: '上記のフォームに計算したい値やテキストを入力または選択してください。',
    howToUseStep2Title: '即座に結果を確認',
    howToUseStep2Desc: '数値を変更するたびにブラウザ内でリアルタイムに自動計算されます。',
    howToUseStep3Title: 'コピーまたは保存',
    howToUseStep3Desc: 'ワンクリックで結果をコピーしたり、ダウンロードしてすぐに活用できます。',
    aboutThisTool: 'このツールについて',
    workedExampleLabel: '計算例・実践ガイド',
    exampleInputLabel: '入力値:',
    exampleOutputLabel: '出力結果:',
    standardsTitle: '計算基準と注意事項',
    standardsDisclaimer: '税務・法務・医療などに関する専門的な判断は、有資格の専門家にご相談ください。',
    exploreMoreCategory: '他のツールを見る:',
    browseAllCategoryTools: '全ツール一覧:',
    relatedToolsSubtitle: 'このカテゴリーの便利な関連ツール',
    browseCategory: 'カテゴリーを見る',
    sisterPlatformBadge: '姉妹プラットフォーム',
    sisterPlatformTitle: 'URL短縮や独自ブランドリンクが必要ですか？',
    sisterPlatformDesc: 'TLink（tlink.bond）を使えば、短縮URLの作成、リアルタイムのクリック計測、高画質QRコードの発行が簡単に行えます。',
    sisterPlatformCta: 'TLinkでリンクを短縮 ↗',

    directoryTitle: 'ツール一覧ディレクトリ',
    directorySubtitle: '433種類の無料オンライン便利ツールを一覧から探せます。キーワード検索やカテゴリー絞り込みが可能です。',
    sortPopular: '並び替え: 人気順',
    sortNameAsc: '並び替え: 名前順 (昇順)',
    sortNameDesc: '並び替え: 名前順 (降順)',
    filterAll: 'すべて',
    showingResults: '表示中:',
    resetCategoryFilter: 'カテゴリー選択を解除',
    noToolsFound: '該当するツールが見つかりませんでした',
    noToolsFoundDesc: '検索キーワードを変更するか、カテゴリーの絞り込みを解除してみてください。',
    resetAllFilters: 'すべてのフィルターをリセット',

    toolsAvailable: '個のツールが利用可能',
    alphabeticalAndPopular: '50音順・人気順',
    faqPrivateQuestion: 'ツールの安全性やプライバシーは保護されていますか？',
    faqPrivateAnswer: 'はい。すべての計算やファイル処理はお客様の端末（ブラウザ）内でのみ完結します。データがサーバーにアップロードされることは一切ありません。',
    faqMobileQuestion: 'スマホやタブレットでも使えますか？'
,
    faqMobileAnswer: 'はい。スマートフォン、タブレット、パソコンなど、あらゆる端末の画面サイズに最適化されています。',
    lookingForElse: '他のカテゴリーをお探しですか？',
    browseAllCategories: '全15カテゴリーを見る'
  },
  fr: {
    allTools: 'Tous les outils',
    categories: 'Catégories',
    guidesBlog: 'Guides et Blog',
    about: 'À propos',
    searchPlaceholder: 'Rechercher parmi 433 outils...',
    popularTools: 'Outils populaires',
    featuredTools: 'Outils en vedette',
    freeAndInstant: '100% Gratuit et Instantané en ligne',
    privateGuarantee: 'Aucun téléversement sur serveur. Fonctionne 100% dans votre navigateur.',
    tryToolNow: 'Utiliser l\'outil maintenant',
    viewAllInCategory: 'Voir tous les outils de cette catégorie',
    exploreCategory: 'Explorer la catégorie',
    openTool: 'Ouvrir l\'outil',
    shareTool: 'Partager l\'outil',
    copyLink: 'Copier le lien',
    copied: 'Copié !',
    howToUseTitle: 'Comment utiliser cet outil',
    faqTitle: 'Foire aux questions',
    relatedToolsTitle: 'Outils associés',
    clientSideBadge: 'Traitement local et privé',
    categoryHubTitle: 'Parcourir les outils par catégorie',
    allCategoriesTitle: 'Toutes les catégories',
    footerTagline: 'Outils en ligne rapides, fiables et confidentiels pour tous.',
    privacyPolicy: 'Politique de confidentialité',
    termsOfService: 'Conditions d\'utilisation',
    contactUs: 'Contactez-nous',

    pillarPrivacyTitle: 'Confidentialité 100% locale',
    pillarPrivacyDesc: 'Vos fichiers et données ne quittent jamais votre appareil.',
    pillarSpeedTitle: 'Vitesse instantanée dans le navigateur',
    pillarSpeedDesc: 'Aucune latence réseau ni file d\'attente de serveur.',
    pillarFreeTitle: 'Aucun compte requis',
    pillarFreeDesc: '100% gratuit et utilisation illimitée sans inscription.',

    howToUseStep1Title: 'Saisissez vos paramètres',
    howToUseStep1Desc: 'Tapez, collez ou sélectionnez vos valeurs dans le formulaire ci-dessus.',
    howToUseStep2Title: 'Visualisez les résultats instantanés',
    howToUseStep2Desc: 'Les calculs se mettent à jour en temps réel à chaque modification.',
    howToUseStep3Title: 'Copiez ou exportez',
    howToUseStep3Desc: 'Cliquez sur copier ou télécharger pour utiliser vos résultats immédiatement.',
    aboutThisTool: 'À propos de cet outil',
    workedExampleLabel: 'Exemple pratique',
    exampleInputLabel: 'Données d\'entrée :',
    exampleOutputLabel: 'Résultat :',
    standardsTitle: 'Normes de calcul',
    standardsDisclaimer: 'Pour tout conseil fiscal, juridique ou médical, consultez des professionnels certifiés.',
    exploreMoreCategory: 'Explorer d\'autres outils dans',
    browseAllCategoryTools: 'Parcourir tous les outils de',
    relatedToolsSubtitle: 'Découvrez d\'autres utilitaires associés dans cette catégorie',
    browseCategory: 'Voir la catégorie',
    sisterPlatformBadge: 'Plateforme sœur',
    sisterPlatformTitle: 'Besoin de raccourcir ou personnaliser des liens ?',
    sisterPlatformDesc: 'Utilisez TLink (tlink.bond) pour créer des liens courts de marque, suivre les clics en temps réel et générer des QR codes.',
    sisterPlatformCta: 'Raccourcir des liens sur TLink ↗',

    directoryTitle: 'Répertoire des outils',
    directorySubtitle: 'Explorez notre catalogue complet de 433 utilitaires gratuits. Recherchez par mot-clé ou filtrez par catégorie.',
    sortPopular: 'Trier : Plus populaires',
    sortNameAsc: 'Trier : Nom (A à Z)',
    sortNameDesc: 'Trier : Nom (Z à A)',
    filterAll: 'Tous',
    showingResults: 'Affichage de',
    resetCategoryFilter: 'Réinitialiser le filtre de catégorie',
    noToolsFound: 'Aucun outil ne correspond à vos critères',
    noToolsFoundDesc: 'Essayez de modifier votre recherche ou de supprimer le filtre de catégorie.',
    resetAllFilters: 'Réinitialiser tous les filtres',

    toolsAvailable: 'outils disponibles',
    alphabeticalAndPopular: 'Alphabétique et populaire',
    faqPrivateQuestion: 'Ces outils sont-ils confidentiels et sécurisés ?',
    faqPrivateAnswer: 'Oui. Tous les calculs et traitements s\'exécutent localement dans votre navigateur web. Aucune donnée n\'est envoyée sur un serveur.',
    faqMobileQuestion: 'Puis-je utiliser ces outils sur mobile ?',
    faqMobileAnswer: 'Chaque outil est entièrement adaptatif et optimisé pour smartphones, tablettes et ordinateurs.',
    lookingForElse: 'Vous cherchez autre chose ?',
    browseAllCategories: 'Parcourir les 15 catégories'
  },
  de: {
    allTools: 'Alle Werkzeuge',
    categories: 'Kategorien',
    guidesBlog: 'Ratgeber & Blog',
    about: 'Über uns',
    searchPlaceholder: '433 Online-Tools durchsuchen...',
    popularTools: 'Beliebte Werkzeuge',
    featuredTools: 'Empfohlene Werkzeuge',
    freeAndInstant: '100% Kostenlos & Sofort Online',
    privateGuarantee: 'Kein Server-Upload. Läuft zu 100% privat und lokal in Ihrem Browser.',
    tryToolNow: 'Werkzeug jetzt nutzen',
    viewAllInCategory: 'Alle Werkzeuge dieser Kategorie ansehen',
    exploreCategory: 'Kategorie erkunden',
    openTool: 'Werkzeug öffnen',
    shareTool: 'Werkzeug teilen',
    copyLink: 'Link kopieren',
    copied: 'Kopiert!',
    howToUseTitle: 'So verwenden Sie dieses Werkzeug',
    faqTitle: 'Häufig gestellte Fragen (FAQ)',
    relatedToolsTitle: 'Ähnliche Werkzeuge',
    clientSideBadge: 'Browser-Lokal & Sicher',
    categoryHubTitle: 'Werkzeuge nach Kategorie durchsuchen',
    allCategoriesTitle: 'Alle Werkzeug-Kategorien',
    footerTagline: 'Schnelle, sichere und private Online-Werkzeuge für jedermann.',
    privacyPolicy: 'Datenschutzrichtlinie',
    termsOfService: 'Nutzungsbedingungen',
    contactUs: 'Kontakt',

    pillarPrivacyTitle: '100% lokale Privatsphäre',
    pillarPrivacyDesc: 'Ihre Dateien und Daten verlassen niemals Ihr Endgerät.',
    pillarSpeedTitle: 'Sofortige Geschwindigkeit im Browser',
    pillarSpeedDesc: 'Keine Netzwerklatenz oder Warteschlangen auf Servern.',
    pillarFreeTitle: 'Keine Registrierung erforderlich',
    pillarFreeDesc: '100% kostenlos bei unbegrenzter täglicher Nutzung.',

    howToUseStep1Title: 'Parameter eingeben',
    howToUseStep1Desc: 'Geben Sie Ihre Werte in das obige Formular ein, fügen Sie sie ein oder wählen Sie Optionen.',
    howToUseStep2Title: 'Ergebnisse in Echtzeit sehen',
    howToUseStep2Desc: 'Berechnungen aktualisieren sich sofort, wenn Sie Werte anpassen.',
    howToUseStep3Title: 'Kopieren oder herunterladen',
    howToUseStep3Desc: 'Klicken Sie auf Kopieren oder Herunterladen, um Ihre Ergebnisse direkt zu verwenden.',
    aboutThisTool: 'Über dieses Werkzeug',
    workedExampleLabel: 'Praxisbeispiel',
    exampleInputLabel: 'Eingabe:',
    exampleOutputLabel: 'Ergebnis:',
    standardsTitle: 'Berechnungsstandards',
    standardsDisclaimer: 'Wenden Sie sich für steuerliche, rechtliche oder medizinische Beratung an zertifizierte Fachleute.',
    exploreMoreCategory: 'Mehr entdecken in',
    browseAllCategoryTools: 'Alle Werkzeuge anzeigen in',
    relatedToolsSubtitle: 'Entdecken Sie weitere nützliche Werkzeuge dieser Kategorie',
    browseCategory: 'Kategorie anzeigen',
    sisterPlatformBadge: 'Partner-Plattform',
    sisterPlatformTitle: 'Möchten Sie URLs kürzen oder personalisieren?',
    sisterPlatformDesc: 'Nutzen Sie TLink (tlink.bond), um kurze Marken-Links zu erstellen, Klicks live zu analysieren und QR-Codes zu generieren.',
    sisterPlatformCta: 'Links auf TLink kürzen ↗',

    directoryTitle: 'Werkzeug-Verzeichnis',
    directorySubtitle: 'Durchsuchen Sie unseren Katalog von 433 kostenlosen Online-Tools nach Stichwort oder filtern Sie nach Kategorie.',
    sortPopular: 'Sortieren: Beliebteste',
    sortNameAsc: 'Sortieren: Name (A bis Z)',
    sortNameDesc: 'Sortieren: Name (Z bis A)',
    filterAll: 'Alle',
    showingResults: 'Zeige',
    resetCategoryFilter: 'Kategoriefilter zurücksetzen',
    noToolsFound: 'Keine Werkzeuge gefunden',
    noToolsFoundDesc: 'Passen Sie Ihre Suchanfrage an oder entfernen Sie den ausgewählten Kategoriefilter.',
    resetAllFilters: 'Alle Filter zurücksetzen',

    toolsAvailable: 'Werkzeuge verfügbar',
    alphabeticalAndPopular: 'Alphabetisch & Beliebt',
    faqPrivateQuestion: 'Sind diese Werkzeuge sicher und privat?',
    faqPrivateAnswer: 'Ja. Alle Berechnungen und Konvertierungen finden ausschließlich in Ihrem Webbrowser statt. Es werden keine Daten an Server übertragen.',
    faqMobileQuestion: 'Funktionieren die Werkzeuge auf mobilen Geräten?',
    faqMobileAnswer: 'Jedes Werkzeug ist vollständig responsiv und ideal auf Smartphones, Tablets und PCs abgestimmt.',
    lookingForElse: 'Suchen Sie eine andere Kategorie?',
    browseAllCategories: 'Alle 15 Kategorien durchsuchen'
  },
  pt: {
    allTools: 'Todas as ferramentas',
    categories: 'Categorias',
    guidesBlog: 'Guias e Blog',
    about: 'Sobre',
    searchPlaceholder: 'Pesquisar 433 ferramentas online...',
    popularTools: 'Ferramentas populares',
    featuredTools: 'Ferramentas em destaque',
    freeAndInstant: '100% Grátis e Instantâneo Online',
    privateGuarantee: 'Zero uploads para servidores. Funciona 100% no seu navegador com total privacidade.',
    tryToolNow: 'Usar ferramenta agora',
    viewAllInCategory: 'Ver todas as ferramentas desta categoria',
    exploreCategory: 'Explorar categoria',
    openTool: 'Abrir ferramenta',
    shareTool: 'Compartilhar ferramenta',
    copyLink: 'Copiar link',
    copied: 'Copiado!',
    howToUseTitle: 'Como usar esta ferramenta',
    faqTitle: 'Perguntas frequentes',
    relatedToolsTitle: 'Ferramentas relacionadas',
    clientSideBadge: 'Processamento local e privado',
    categoryHubTitle: 'Navegar por categorias',
    allCategoriesTitle: 'Todas as categorias',
    footerTagline: 'Ferramentas online rápidas, seguras e privadas para todos.',
    privacyPolicy: 'Política de privacidade',
    termsOfService: 'Termos de serviço',
    contactUs: 'Fale conosco',

    pillarPrivacyTitle: '100% de privacidade local',
    pillarPrivacyDesc: 'Seus arquivos e dados nunca saem do seu dispositivo.',
    pillarSpeedTitle: 'Velocidade instantânea no navegador',
    pillarSpeedDesc: 'Zero latência de rede e sem filas de espera em servidores.',
    pillarFreeTitle: 'Sem necessidade de conta',
    pillarFreeDesc: '100% gratuito com uso diário ilimitado.',

    howToUseStep1Title: 'Insira seus parâmetros',
    howToUseStep1Desc: 'Digite, cole ou selecione seus valores no formulário acima.',
    howToUseStep2Title: 'Veja os resultados instantâneos',
    howToUseStep2Desc: 'Os cálculos são atualizados em tempo real conforme você altera os valores.',
    howToUseStep3Title: 'Copie ou exporte',
    howToUseStep3Desc: 'Clique em copiar ou baixar para usar os resultados imediatamente.',
    aboutThisTool: 'Sobre esta ferramenta',
    workedExampleLabel: 'Exemplo prático',
    exampleInputLabel: 'Entrada:',
    exampleOutputLabel: 'Resultado:',
    standardsTitle: 'Padrões de cálculo',
    standardsDisclaimer: 'Para orientações fiscais, jurídicas ou médicas, consulte profissionais certificados.',
    exploreMoreCategory: 'Explore mais em',
    browseAllCategoryTools: 'Ver todas as ferramentas de',
    relatedToolsSubtitle: 'Descubra mais utilitários relacionados nesta categoria',
    browseCategory: 'Ver categoria',
    sisterPlatformBadge: 'Plataforma parceira',
    sisterPlatformTitle: 'Precisa encurtar ou personalizar links?',
    sisterPlatformDesc: 'Use o TLink (tlink.bond) para criar links curtos personalizados, rastrear métricas de cliques e gerar códigos QR.',
    sisterPlatformCta: 'Encurtar links no TLink ↗',

    directoryTitle: 'Diretório de ferramentas',
    directorySubtitle: 'Navegue por nosso catálogo de 433 utilitários gratuitos. Pesquise por palavra-chave ou filtre por categoria.',
    sortPopular: 'Ordenar: Mais populares',
    sortNameAsc: 'Ordenar: Nome (A a Z)',
    sortNameDesc: 'Ordenar: Nome (Z a A)',
    filterAll: 'Todas',
    showingResults: 'Mostrando',
    resetCategoryFilter: 'Redefinir filtro de categoria',
    noToolsFound: 'Nenhuma ferramenta encontrada',
    noToolsFoundDesc: 'Tente ajustar sua pesquisa ou remover o filtro de categoria selecionado.',
    resetAllFilters: 'Redefinir todos os filtros',

    toolsAvailable: 'ferramentas disponíveis',
    alphabeticalAndPopular: 'Alfabético e popular',
    faqPrivateQuestion: 'Estas ferramentas são privadas e seguras?',
    faqPrivateAnswer: 'Sim. Todos os cálculos e operações são executados localmente no seu navegador. Seus dados nunca são enviados a servidores.',
    faqMobileQuestion: 'Posso usar estas ferramentas no celular?',
    faqMobileAnswer: 'Todas as ferramentas são responsivas e adaptadas para celulares, tablets e computadores.',
    lookingForElse: 'Procurando outra categoria?',
    browseAllCategories: 'Ver todas as 15 categorias'
  },
  ko: {
    allTools: '전체 도구',
    categories: '카테고리',
    guidesBlog: '가이드 및 블로그',
    about: '소개',
    searchPlaceholder: '433개 온라인 도구 검색...',
    popularTools: '인기 도구',
    featuredTools: '추천 도구',
    freeAndInstant: '100% 무료 & 즉시 실행 온라인 도구',
    privateGuarantee: '서버 업로드 없음. 브라우저에서 100% 안전하고 비공개로 처리됩니다.',
    tryToolNow: '도구 바로 사용하기',
    viewAllInCategory: '이 카테고리의 모든 도구 보기',
    exploreCategory: '카테고리 둘러보기',
    openTool: '도구 열기',
    shareTool: '도구 공유하기',
    copyLink: '링크 복사',
    copied: '복사 완료!',
    howToUseTitle: '사용 방법',
    faqTitle: '자주 묻는 질문',
    relatedToolsTitle: '관련 도구',
    clientSideBadge: '브라우저 직접 실행 & 개인정보 보호',
    categoryHubTitle: '카테고리별 도구 찾기',
    allCategoriesTitle: '전체 카테고리',
    footerTagline: '누구나 빠르고 안전하게 사용하는 비공개 온라인 무료 도구 모음.',
    privacyPolicy: '개인정보 처리방침',
    termsOfService: '이용약관',
    contactUs: '문의하기',

    pillarPrivacyTitle: '100% 브라우저 로컬 개인정보 보호',
    pillarPrivacyDesc: '사용자의 파일과 데이터는 외부 서버로 전송되지 않습니다.',
    pillarSpeedTitle: '대기 시간 없는 초고속 실행',
    pillarSpeedDesc: '네트워크 대기나 서버 큐 없이 브라우저에서 즉시 실행됩니다.',
    pillarFreeTitle: '로그인 및 회원가입 불필요',
    pillarFreeDesc: '모든 도구를 매일 제한 없이 100% 무료로 이용하실 수 있습니다.',

    howToUseStep1Title: '데이터 입력하기',
    howToUseStep1Desc: '위 입력 양식에 계산하고자 하는 값이나 텍스트를 입력하거나 붙여넣으세요.',
    howToUseStep2Title: '실시간 결과 확인',
    howToUseStep2Desc: '값을 변경하는 즉시 브라우저에서 실시간으로 계산 결과가 도출됩니다.',
    howToUseStep3Title: '복사 및 내보내기',
    howToUseStep3Desc: '결과를 한 번의 클릭으로 복사하거나 다운로드하여 바로 활용하세요.',
    aboutThisTool: '도구 안내',
    workedExampleLabel: '실제 예시',
    exampleInputLabel: '입력값:',
    exampleOutputLabel: '결과값:',
    standardsTitle: '계산 기준 및 유의사항',
    standardsDisclaimer: '세무, 법률 또는 의료적 판단이 필요한 사안은 공인 전문가와 상담하시기 바랍니다.',
    exploreMoreCategory: '카테고리 도구 더보기:',
    browseAllCategoryTools: '전체 도구 둘러보기:',
    relatedToolsSubtitle: '이 카테고리의 유용한 관련 도구',
    browseCategory: '카테고리 보기',
    sisterPlatformBadge: '패밀리 서비스',
    sisterPlatformTitle: 'URL 단축 및 맞춤형 브랜딩 링크가 필요하신가요?',
    sisterPlatformDesc: 'TLink(tlink.bond)를 이용해 링크를 단축하고, 실시간 클릭 통계를 확인하며 고해상도 QR 코드를 생성해보세요.',
    sisterPlatformCta: 'TLink에서 링크 단축하기 ↗',

    directoryTitle: '도구 모음 디렉토리',
    directorySubtitle: '433개 무료 온라인 도구를 한눈에 둘러보세요. 키워드 검색과 카테고리 필터를 지원합니다.',
    sortPopular: '정렬: 인기순',
    sortNameAsc: '정렬: 이름순 (가나다)',
    sortNameDesc: '정렬: 이름 역순 (하파타)',
    filterAll: '전체',
    showingResults: '표시 중:',
    resetCategoryFilter: '카테고리 필터 초기화',
    noToolsFound: '조건에 일치하는 도구를 찾지 못했습니다',
    noToolsFoundDesc: '검색어를 변경하거나 카테고리 선택을 해제해보세요.',
    resetAllFilters: '모든 필터 초기화',

    toolsAvailable: '개 도구 이용 가능',
    alphabeticalAndPopular: '가나다순 및 인기순',
    faqPrivateQuestion: '도구의 보안과 개인정보는 안전한가요?',
    faqPrivateAnswer: '네. 모든 계산과 파일 변환은 사용자의 웹 브라우저 내에서만 100% 실행되며, 파일이나 개인 데이터가 서버로 전송되지 않습니다.',
    faqMobileQuestion: '스마트폰이나 태블릿에서도 사용할 수 있나요?',
    faqMobileAnswer: '네. 모든 도구는 반응형으로 제작되어 모바일 기기, 태블릿, 데스크톱 PC 등 모든 기기에 완벽히 최적화되어 있습니다.',
    lookingForElse: '다른 카테고리를 찾고 계신가요?',
    browseAllCategories: '15개 카테고리 전체 보기'
  },
  it: {
    allTools: 'Tutti gli strumenti',
    categories: 'Categorie',
    guidesBlog: 'Guide e Blog',
    about: 'Chi siamo',
    searchPlaceholder: 'Cerca tra 433 strumenti online...',
    popularTools: 'Strumenti popolari',
    featuredTools: 'Strumenti in evidenza',
    freeAndInstant: '100% Gratuito e Istantaneo Online',
    privateGuarantee: 'Nessun caricamento su server. Elaborazione 100% privata e locale nel browser.',
    tryToolNow: 'Usa strumento adesso',
    viewAllInCategory: 'Vedi tutti gli strumenti in questa categoria',
    exploreCategory: 'Esplora categoria',
    openTool: 'Apri strumento',
    shareTool: 'Condividi strumento',
    copyLink: 'Copia link',
    copied: 'Copiato!',
    howToUseTitle: 'Come usare questo strumento',
    faqTitle: 'Domande frequenti',
    relatedToolsTitle: 'Strumenti correlati',
    clientSideBadge: 'Elaborazione locale e sicura',
    categoryHubTitle: 'Sfoglia gli strumenti per categoria',
    allCategoriesTitle: 'Tutte le categorie',
    footerTagline: 'Strumenti online veloci, sicuri e privati per tutti.',
    privacyPolicy: 'Informativa sulla privacy',
    termsOfService: 'Termini di servizio',
    contactUs: 'Contattaci',

    pillarPrivacyTitle: 'Privacy 100% nel browser',
    pillarPrivacyDesc: 'I tuoi file e dati non lasciano mai il tuo dispositivo.',
    pillarSpeedTitle: 'Velocità immediata nel browser',
    pillarSpeedDesc: 'Zero latenza di rete e nessuna coda di elaborazione.',
    pillarFreeTitle: 'Nessun account richiesto',
    pillarFreeDesc: '100% gratuito con utilizzo illimitato ogni giorno.',

    howToUseStep1Title: 'Inserisci i tuoi parametri',
    howToUseStep1Desc: 'Digita, incolla o seleziona i valori desiderati nel modulo sopra.',
    howToUseStep2Title: 'Visualizza i risultati all\'istante',
    howToUseStep2Desc: 'I calcoli si aggiornano in tempo reale man mano que modifichi i valori.',
    howToUseStep3Title: 'Copia o scarica',
    howToUseStep3Desc: 'Fai clic su copia o scarica per utilizzare subito i tuoi risultati.',
    aboutThisTool: 'Informazioni su questo strumento',
    workedExampleLabel: 'Esempio pratico',
    exampleInputLabel: 'Dati di input:',
    exampleOutputLabel: 'Risultato:',
    standardsTitle: 'Standard di calcolo',
    standardsDisclaimer: 'Per consulenze fiscali, legali o mediche, rivolgiti a professionisti qualificati.',
    exploreMoreCategory: 'Scopri di più in',
    browseAllCategoryTools: 'Vedi tutti gli strumenti in',
    relatedToolsSubtitle: 'Scopri altri strumenti correlati in questa categoria',
    browseCategory: 'Vedi categoria',
    sisterPlatformBadge: 'Piattaforma partner',
    sisterPlatformTitle: 'Vuoi accorciare o personalizzare i tuoi link?',
    sisterPlatformDesc: 'Usa TLink (tlink.bond) per creare short link personalizzati, monitorare i clic in tempo reale e scaricare codici QR ad alta risoluzione.',
    sisterPlatformCta: 'Accorcia link su TLink ↗',

    directoryTitle: 'Elenco degli strumenti',
    directorySubtitle: 'Esplora il nostro catalogo completo di 433 utilità gratuite. Cerca per parola chiave o filtra per categoria.',
    sortPopular: 'Ordina: Più popolari',
    sortNameAsc: 'Ordina: Nome (A - Z)',
    sortNameDesc: 'Ordina: Nome (Z - A)',
    filterAll: 'Tutti',
    showingResults: 'Visualizzazione di',
    resetCategoryFilter: 'Reimposta filtro categoria',
    noToolsFound: 'Nessuno strumento trovato con questi criteri',
    noToolsFoundDesc: 'Prova a modificare la ricerca o a rimuovere il filtro di categoria.',
    resetAllFilters: 'Reimposta tutti i filtri',

    toolsAvailable: 'strumenti disponibili',
    alphabeticalAndPopular: 'Alfabetico e popolare',
    faqPrivateQuestion: 'Questi strumenti sono privati e sicuri?',
    faqPrivateAnswer: 'Sì. Tutti i calcoli e i processi avvengono esclusivamente nel tuo browser web. Nessun dato viene mai inviato o memorizzato su server esterni.',
    faqMobileQuestion: 'Posso usare questi strumenti da smartphone?',
    faqMobileAnswer: 'Ogni strumento è completamente reattivo e ottimizzato per smartphone, tablet e computer desktop.',
    lookingForElse: 'Cerchi un\'altra categoria?',
    browseAllCategories: 'Sfoglia tutte le 15 categorie'
  }
}

export const CATEGORY_LOCALIZED: Record<string, Record<Locale, { name: string; description: string }>> = {
  calculators: {
    en: { name: 'Calculators', description: 'Financial, math, scientific, loan, tax, and fitness calculators.' },
    es: { name: 'Calculadoras', description: 'Calculadoras financieras, matemáticas, préstamos, impuestos y salud.' },
    ja: { name: '計算機・計算ツール', description: '金融、ローン、税金、数学、健康・フィットネス計算機。' },
    fr: { name: 'Calculatrices', description: 'Calculatrices financières, de prêt, d\'impôt, de maths et de santé.' },
    de: { name: 'Rechner', description: 'Finanzrechner, Darlehensrechner, Steuerrechner und Mathe-Werkzeuge.' },
    pt: { name: 'Calculadoras', description: 'Calculadoras financeiras, de empréstimos, impostos, matemática e saúde.' },
    ko: { name: '계산기', description: '금융, 대출, 세금, 수학, 건강 및 피트니스 계산기 모음.' },
    it: { name: 'Calcolatori', description: 'Calcolatori finanziari, prestiti, tasse, matematica e salute.' }
  },
  'date-time': {
    en: { name: 'Date & Time', description: 'Age calculators, date differences, time zones, calendars, and countdowns.' },
    es: { name: 'Fecha y Hora', description: 'Calculadoras de edad, diferencia de fechas, zonas horarias y calendarios.' },
    ja: { name: '日付と時間', description: '年齢計算、日付差分、タイムゾーン換算、カレンダー生成ツール。' },
    fr: { name: 'Date et Heure', description: 'Calcul de l\'âge, différence de dates, fuseaux horaires et comptes à rebours.' },
    de: { name: 'Datum & Uhrzeit', description: 'Altersrechner, Datumsdifferenz, Zeitzonen und Countdowns.' },
    pt: { name: 'Data e Hora', description: 'Calculadoras de idade, diferença de datas, fusos horários e calendários.' },
    ko: { name: '날짜 및 시간', description: '나이 계산기, 날짜 차이, 표준시 변환, 타이머 및 달력 도구.' },
    it: { name: 'Data e Ora', description: 'Calcolatore dell\'età, differenza tra date, fusi orari e timer.' }
  },
  'text-writing': {
    en: { name: 'Text & Writing', description: 'Word counters, text case converters, diff checkers, and formatting tools.' },
    es: { name: 'Texto y Escritura', description: 'Contador de palabras, conversor de mayúsculas y formato de texto.' },
    ja: { name: 'テキスト・文章校正', description: '文字数カウント、大文字・小文字変換、テキスト比較ツール。' },
    fr: { name: 'Texte et Rédaction', description: 'Compteur de mots, conversion de casse et mise en forme de texte.' },
    de: { name: 'Text & Schreiben', description: 'Wortzähler, Groß-/Kleinschreibung und Textformatierung.' },
    pt: { name: 'Texto e Escrita', description: 'Contador de palavras, conversão de maiúsculas/minúsculas e formatação.' },
    ko: { name: '텍스트 및 문서 작성', description: '글자 수 세기, 대소문자 변환, 텍스트 비교 및 서식 도구.' },
    it: { name: 'Testo e Scrittura', description: 'Conteggio parole, conversione maiuscole/minuscole e formattazione.' }
  },
  'pdf-documents': {
    en: { name: 'PDF & Documents', description: 'Merge, split, compress, convert, rotate, and secure PDF files.' },
    es: { name: 'PDF y Documentos', description: 'Unir, dividir, comprimir, convertir y proteger archivos PDF.' },
    ja: { name: 'PDF・ドキュメント', description: 'PDFの結合、分割、圧縮、変換、回転、保護ツール。' },
    fr: { name: 'PDF et Documents', description: 'Fusionner, diviser, compresser, convertir et protéger vos PDF.' },
    de: { name: 'PDF & Dokumente', description: 'PDF zusammenfügen, teilen, komprimieren, konvertieren und schützen.' },
    pt: { name: 'PDF e Documentos', description: 'Juntar, dividir, comprimir, converter e proteger arquivos PDF.' },
    ko: { name: 'PDF 및 문서 도구', description: 'PDF 병합, 분할, 압축, 변환, 회전 및 암호화 도구.' },
    it: { name: 'PDF e Documenti', description: 'Unisci, dividi, comprimi, converti e proteggi file PDF.' }
  },
  'image-tools': {
    en: { name: 'Image Tools', description: 'Resize, crop, convert, compress, rotate, and generate favicons.' },
    es: { name: 'Herramientas de Imagen', description: 'Redimensionar, recortar, convertir formatos y comprimir imágenes.' },
    ja: { name: '画像編集ツール', description: '画像のリサイズ、トリミング、形式変換、圧縮、ファビコン作成。' },
    fr: { name: 'Outils d\'Image', description: 'Redimensionner, rogner, convertir, compresser et créer des favicons.' },
    de: { name: 'Bild-Werkzeuge', description: 'Bilder verkleinern, zuschneiden, konvertieren und komprimieren.' },
    pt: { name: 'Ferramentas de Imagem', description: 'Redimensionar, cortar, converter formatos e comprimir fotos.' },
    ko: { name: '이미지 도구', description: '이미지 크기 조절, 자르기, 포맷 변환, 압축 및 파비콘 생성.' },
    it: { name: 'Strumenti Immagine', description: 'Ridimensiona, ritaglia, converti formati e comprimi immagini.' }
  },
  'file-conversion': {
    en: { name: 'File Conversion', description: 'Convert between CSV, JSON, XML, SVG, HEIC, and media formats.' },
    es: { name: 'Conversión de Archivos', description: 'Convertir entre formatos CSV, JSON, XML, SVG, HEIC y medios.' },
    ja: { name: 'ファイル変換', description: 'CSV、JSON、XML、SVG、HEIC、動画・音声形式の相互変換。' },
    fr: { name: 'Conversion de Fichiers', description: 'Convertir entre CSV, JSON, XML, SVG, HEIC et formats multimédias.' },
    de: { name: 'Dateikonvertierung', description: 'Konvertierung zwischen CSV, JSON, XML, SVG, HEIC und Medien.' },
    pt: { name: 'Conversão de Arquivos', description: 'Converter entre formatos CSV, JSON, XML, SVG, HEIC e mídia.' },
    ko: { name: '파일 변환', description: 'CSV, JSON, XML, SVG, HEIC 및 미디어 포맷 상호 변환.' },
    it: { name: 'Conversione File', description: 'Converti tra formati CSV, JSON, XML, SVG, HEIC e multimediali.' }
  },
  'developer-tools': {
    en: { name: 'Developer Tools', description: 'Formatters, validators, encoders, decoders, regex testers, and APIs.' },
    es: { name: 'Herramientas de Desarrollador', description: 'Formateadores JSON, validadores, codificadores Base64 y regex.' },
    ja: { name: '開発者ツール', description: 'JSON整形、バリデーター、Base64エンコード、正規表現テスター。' },
    fr: { name: 'Outils Développeur', description: 'Formateurs JSON, validateurs, encodeurs Base64 et testeurs regex.' },
    de: { name: 'Entwickler-Tools', description: 'JSON-Formatierer, Validatoren, Base64-Encoder und Regex-Tester.' },
    pt: { name: 'Ferramentas para Desenvolvedores', description: 'Formatadores JSON, validadores, codificadores Base64 e regex.' },
    ko: { name: '개발자 도구', description: 'JSON 포맷터, 유효성 검사기, Base64 인코더, 정규식 테스터.' },
    it: { name: 'Strumenti per Sviluppatori', description: 'Formattatori JSON, validatori, codificatori Base64 e regex.' }
  },
  'unit-converters': {
    en: { name: 'Unit Converters', description: 'Length, weight, temperature, speed, area, volume, and data converters.' },
    es: { name: 'Conversores de Unidades', description: 'Conversión de longitud, peso, temperatura, velocidad y volumen.' },
    ja: { name: '単位換算', description: '長さ、重さ、温度、速度、面積、データ容量などの単位変換。' },
    fr: { name: 'Convertisseurs d\'Unités', description: 'Conversion de longueur, poids, température, vitesse et volume.' },
    de: { name: 'Einheitenumrechner', description: 'Umrechnung von Länge, Gewicht, Temperatur, Geschwindigkeit und Volumen.' },
    pt: { name: 'Conversores de Unidades', description: 'Conversão de comprimento, peso, temperatura, velocidade e dados.' },
    ko: { name: '단위 변환기', description: '길이, 무게, 온도, 속도, 넓이, 부피 및 데이터 단위 변환.' },
    it: { name: 'Convertitori di Unità', description: 'Conversione di lunghezza, peso, temperatura, velocità e volume.' }
  },
  generators: {
    en: { name: 'Generators', description: 'QR codes, barcodes, passwords, UUIDs, dummy text, and mock data.' },
    es: { name: 'Generadores', description: 'Códigos QR, códigos de barras, contraseñas seguras y UUIDs.' },
    ja: { name: 'ジェネレーター', description: 'QRコード作成、バーコード、安全なパスワード、UUID生成。' },
    fr: { name: 'Générateurs', description: 'Codes QR, codes-barres, mots de passe sécurisés et UUID.' },
    de: { name: 'Generatoren', description: 'QR-Codes, Barcodes, sichere Passwörter und UUIDs generieren.' },
    pt: { name: 'Geradores', description: 'Códigos QR, códigos de barras, senhas seguras e UUIDs.' },
    ko: { name: '생성기', description: 'QR 코드, 바코드, 보안 비밀번호, UUID 및 더미 데이터 생성기.' },
    it: { name: 'Generatori', description: 'Codici QR, codici a barre, password sicure e UUID.' }
  },
  'seo-website': {
    en: { name: 'SEO & Website', description: 'Meta tag generators, SERP previews, sitemaps, robots.txt, and DNS.' },
    es: { name: 'SEO y Sitios Web', description: 'Generador de meta etiquetas, vista previa SERP, sitemaps y DNS.' },
    ja: { name: 'SEO・ウェブサイト', description: 'メタタグ作成、検索結果プレビュー、サイトマップ、DNS確認。' },
    fr: { name: 'SEO et Sites Web', description: 'Générateurs de balises méta, aperçu SERP, sitemaps et DNS.' },
    de: { name: 'SEO & Website', description: 'Meta-Tag-Generatoren, SERP-Vorschau, Sitemaps und DNS-Checks.' },
    pt: { name: 'SEO e Sites', description: 'Geradores de meta tags, prévias de SERP, sitemaps e DNS.' },
    ko: { name: 'SEO 및 웹사이트', description: '메타태그 생성기, 검색결과 미리보기, 사이트맵 및 DNS 조회.' },
    it: { name: 'SEO e Siti Web', description: 'Generatori di meta tag, anteprima SERP, sitemap e DNS.' }
  },
  'business-work': {
    en: { name: 'Business & Work', description: 'Invoices, receipts, quotes, profit margins, salary, and cash counters.' },
    es: { name: 'Negocios y Trabajo', description: 'Facturas, recibos, presupuestos, márgenes de ganancia y conteo de dinero.' },
    ja: { name: 'ビジネス・業務', description: '請求書、領収書、見積書、利益率計算、金種計算機。' },
    fr: { name: 'Affaires et Travail', description: 'Factures, reçus, devis, marges bénéficiaires et comptage d\'espèces.' },
    de: { name: 'Wirtschaft & Arbeit', description: 'Rechnungen, Quittungen, Angebote, Gewinnmargen und Geldzähler.' },
    pt: { name: 'Negócios e Trabalho', description: 'Faturas, recibos, orçamentos, margens de lucro e contador de dinheiro.' },
    ko: { name: '비즈니스 및 업무', description: '인보이스, 영수증, 견적서, 마진 계산 및 현금 계산기.' },
    it: { name: 'Affari e Lavoro', description: 'Fatture, ricevute, preventivi, margini di profitto e conta-denaro.' }
  },
  education: {
    en: { name: 'Education', description: 'GPA calculators, citation formatters, scientific notation, and quizzes.' },
    es: { name: 'Educación', description: 'Calculadora de promedio GPA, generador de citas y herramientas de estudio.' },
    ja: { name: '教育・学習', description: 'GPA計算、引用フォーマッター、科学的記数法、学習ツール。' },
    fr: { name: 'Éducation', description: 'Calculateurs de moyenne GPA, formatage de citations et notation scientifique.' },
    de: { name: 'Bildung & Lernen', description: 'Notendurchschnitt-Rechner, Zitier-Formatierer und wissenschaftliche Tools.' },
    pt: { name: 'Educação', description: 'Calculadoras de média GPA, formatação de citações e ferramentas de estudo.' },
    ko: { name: '교육 및 학습', description: '학점 계산기, 인용 서식 변환기, 과학적 표기법 및 학습 도구.' },
    it: { name: 'Istruzione', description: 'Calcolatore media esami (GPA), formattazione citazioni e strumenti di studio.' }
  },
  'everyday-life': {
    en: { name: 'Everyday Life', description: 'Fuel economy, cooking conversions, tips, budgets, and grocery planning.' },
    es: { name: 'Vida Cotidiana', description: 'Consumo de combustible, conversión de recetas, propinas y presupuestos.' },
    ja: { name: '日常生活', description: '燃費計算、料理の分量換算、チップ計算、家計簿ツール。' },
    fr: { name: 'Vie Quotidienne', description: 'Consommation de carburant, conversions de cuisine, pourboires et budget.' },
    de: { name: 'Alltag', description: 'Kraftstoffverbrauch, Küchenumrechner, Trinkgeld- und Haushaltsrechner.' },
    pt: { name: 'Vida Cotidiana', description: 'Consumo de combustível, conversão de receitas, gorjetas e orçamento.' },
    ko: { name: '일상 생활', description: '연비 계산기, 요리 계량 변환, 팁 계산기 및 가계부 도구.' },
    it: { name: 'Vita Quotidiana', description: 'Consumo carburante, conversioni da cucina, mance e budget familiare.' }
  },
  'social-media': {
    en: { name: 'Social Media', description: 'Character counters, hashtag helpers, bio formatters, and image previews.' },
    es: { name: 'Redes Sociales', description: 'Contador de caracteres, generador de hashtags y vista previa de imágenes.' },
    ja: { name: 'ソーシャルメディア', description: '文字数カウント、ハッシュタグ補助、プロフィール編集、画像プレビュー。' },
    fr: { name: 'Réseaux Sociaux', description: 'Compteurs de caractères, aides aux hashtags et aperçu d\'images.' },
    de: { name: 'Soziale Medien', description: 'Zeichenzähler, Hashtag-Tools, Profil-Formatierung und Bildvorschauen.' },
    pt: { name: 'Redes Sociais', description: 'Contadores de caracteres, geradores de hashtags e prévias de imagens.' },
    ko: { name: '소셜 미디어', description: '글자 수 세기, 해시태그 생성기, 프로필 서식 및 이미지 미리보기.' },
    it: { name: 'Social Media', description: 'Conteggio caratteri, helper per hashtag e anteprime immagini.' }
  },
  'privacy-security': {
    en: { name: 'Privacy & Security', description: 'Password checkers, SHA hashes, SSL certificate checks, and encryption.' },
    es: { name: 'Privacidad y Seguridad', description: 'Comprobador de contraseñas, hashes SHA, certificados SSL y cifrado.' },
    ja: { name: 'プライバシー・セキュリティ', description: 'パスワード強度判定、SHAハッシュ生成、SSL証明書確認、暗号化。' },
    fr: { name: 'Confidentialité et Sécurité', description: 'Vérificateurs de mots de passe, hash SHA, certificats SSL et chiffrement.' },
    de: { name: 'Datenschutz & Sicherheit', description: 'Passwort-Tester, SHA-Hash-Generatoren, SSL-Zertifikate und Verschlüsselung.' },
    pt: { name: 'Privacidade e Segurança', description: 'Verificadores de senhas, hashes SHA, certificados SSL e criptografia.' },
    ko: { name: '개인정보 및 보안', description: '비밀번호 강도 검사, SHA 해시 생성, SSL 인증서 조회 및 암호화.' },
    it: { name: 'Privacy e Sicurezza', description: 'Test robustezza password, hash SHA, verifica certificati SSL e crittografia.' }
  }
}

/**
 * Idiomatic dictionary of topic / root concepts in tools
 */
export const TOPIC_TERMS: Record<string, Record<Locale, string>> = {
  // Financial & Math
  'percentage': { en: 'Percentage', es: 'porcentaje', ja: 'パーセント・割合', fr: 'pourcentage', de: 'Prozent', pt: 'porcentagem', ko: '백분율 (퍼센트)', it: 'percentuale' },
  'mortgage': { en: 'Mortgage', es: 'hipoteca', ja: '住宅ローン', fr: 'prêt immobilier', de: 'Baufinanzierung', pt: 'hipoteca', ko: '주택담보대출', it: 'mutuo' },
  'compound interest': { en: 'Compound Interest', es: 'interés compuesto', ja: '複利', fr: 'intérêts composés', de: 'Zinseszins', pt: 'juros compostos', ko: '복리', it: 'interesse composto' },
  'simple interest': { en: 'Simple Interest', es: 'interés simple', ja: '単利', fr: 'intérêt simple', de: 'Einfacher Zins', pt: 'juros simples', ko: '단리', it: 'interesse semplice' },
  'loan': { en: 'Loan', es: 'préstamos', ja: 'ローン返済', fr: 'prêt', de: 'Kredit', pt: 'empréstimo', ko: '대출', it: 'prestito' },
  'auto loan': { en: 'Auto Loan', es: 'préstamo de auto', ja: '自動車ローン', fr: 'prêt auto', de: 'Autokredit', pt: 'financiamento de veículos', ko: '자동차 대출', it: 'prestito auto' },
  'sales tax': { en: 'Sales Tax', es: 'impuesto sobre ventas', ja: '消費税', fr: 'taxe sur la valeur ajoutée', de: 'Mehrwertsteuer', pt: 'imposto sobre vendas', ko: '부가가치세', it: 'imposta sulle vendite' },
  'discount': { en: 'Discount', es: 'descuentos', ja: '割引・値引き', fr: 'remise', de: 'Rabatt', pt: 'desconto', ko: '할인율', it: 'sconto' },
  'tip': { en: 'Tip', es: 'propinas', ja: 'チップ', fr: 'pourboire', de: 'Trinkgeld', pt: 'gorjeta', ko: '팁', it: 'mancia' },
  'salary': { en: 'Salary', es: 'salario neto', ja: '給与・年収', fr: 'salaire', de: 'Gehalt', pt: 'salário', ko: '급여 및 연봉', it: 'stipendio' },
  'hourly to salary': { en: 'Hourly to Salary', es: 'salario por hora a anual', ja: '時給から月給・年収換算', fr: 'salaire horaire en annuel', de: 'Stundenlohn in Gehalt', pt: 'salário por hora para anual', ko: '시급 연봉 변환', it: 'paga oraria in stipendio' },
  'average': { en: 'Average', es: 'promedio', ja: '平均値', fr: 'moyenne', de: 'Durchschnitt', pt: 'média', ko: '평균값', it: 'media' },
  'fraction': { en: 'Fraction', es: 'fracciones', ja: '分数', fr: 'fractions', de: 'Brüche', pt: 'frações', ko: '분수', it: 'frazioni' },
  'scientific': { en: 'Scientific', es: 'científica', ja: '関数電卓', fr: 'scientifique', de: 'Wissenschaftlicher', pt: 'científica', ko: '공학용', it: 'scientifica' },
  'retirement': { en: 'Retirement', es: 'jubilación', ja: '退職金・老後資金', fr: 'retraite', de: 'Ruhestand', pt: 'aposentadoria', ko: '은퇴 자금', it: 'pensione' },
  'investment': { en: 'Investment', es: 'inversiones', ja: '資産運用・投資', fr: 'investissement', de: 'Geldanlage', pt: 'investimento', ko: '투자 수익', it: 'investimento' },
  'how long will my money last': { en: 'How Long Will My Money Last', es: 'duración de ahorros y dinero', ja: '老後資金・貯金寿命', fr: 'longévité de l\'épargne', de: 'Vermögensreichweite', pt: 'duração do dinheiro e reserva', ko: '은퇴 자금 수명', it: 'durata dei risparmi' },
  'money counter': { en: 'Money Counter', es: 'contador de dinero y caja', ja: '金種計算機（レジ現金）', fr: 'compteur d\'argent et de caisse', de: 'Geldzähler & Kassenrechner', pt: 'contador de dinheiro e caixa', ko: '금종 계산기 (현금 정산)', it: 'conta denaro e cassa' },
  'cash counter': { en: 'Cash Counter', es: 'contador de efectivo', ja: '現金カウンター', fr: 'compteur d\'espèces', de: 'Bargeldzähler', pt: 'contador de dinheiro', ko: '현금 계수기', it: 'conta contanti' },
  'amortization': { en: 'Amortization', es: 'amortización de préstamos', ja: 'ローン償還表', fr: 'tableau d\'amortissement', de: 'Tilgungsplan', pt: 'amortização', ko: '대출 상환표', it: 'ammortamento' },
  'roi': { en: 'ROI', es: 'retorno de inversión (ROI)', ja: 'ROI（投資収益率）', fr: 'retour sur investissement (ROI)', de: 'Kapitalrendite (ROI)', pt: 'retorno sobre investimento (ROI)', ko: '투자수익률 (ROI)', it: 'ritorno sull\'investimento (ROI)' },
  'profit margin': { en: 'Profit Margin', es: 'margen de beneficio', ja: '利益率・粗利', fr: 'marge bénéficiaire', de: 'Gewinnmarge', pt: 'margem de lucro', ko: '마진율 (수익률)', it: 'margine di profitto' },
  'gpa': { en: 'GPA', es: 'promedio de calificaciones (GPA)', ja: 'GPA成績', fr: 'moyenne pondérée (GPA)', de: 'Notendurchschnitt (GPA)', pt: 'média de notas (GPA)', ko: '학점 (GPA)', it: 'media voti (GPA)' },

  // Health & Body
  'bmi': { en: 'BMI', es: 'Índice de Masa Corporal (IMC)', ja: 'BMI（肥満度）', fr: 'Indice de Masse Corporelle (IMC)', de: 'Body-Mass-Index (BMI)', pt: 'Índice de Massa Corporal (IMC)', ko: '체질량지수 (BMI)', it: 'Indice di Massa Corporea (BMI)' },
  'bmr': { en: 'BMR', es: 'Tasa Metabólica Basal (TMB)', ja: '基礎代謝量（BMR）', fr: 'Métabolisme de Base (BMR)', de: 'Grundumsatz (BMR)', pt: 'Taxa Metabólica Basal (TMB)', ko: '기초대사량 (BMR)', it: 'Metabolismo Basale (BMR)' },
  'calorie': { en: 'Calorie', es: 'calorías diarias', ja: 'カロリー消費・摂取', fr: 'calories', de: 'Kalorienbedarf', pt: 'calorias', ko: '칼로리', it: 'calorie' },
  'body fat': { en: 'Body Fat', es: 'grasa corporal', ja: '体脂肪率', fr: 'masse grasse', de: 'Körperfettanteil', pt: 'gordura corporal', ko: '체지방률', it: 'grasso corporeo' },
  'ideal weight': { en: 'Ideal Weight', es: 'peso ideal', ja: '適正体重・標準体重', fr: 'poids idéal', de: 'Idealgewicht', pt: 'peso ideal', ko: '적정 표준 체중', it: 'peso ideale' },
  'pace': { en: 'Pace', es: 'ritmo de carrera', ja: 'ランニングペース', fr: 'allure de course', de: 'Lauf-Pace', pt: 'ritmo de corrida', ko: '러닝 페이스', it: 'passo di corsa' },

  // Date & Time
  'age': { en: 'Age', es: 'edad exacta', ja: '年齢・生年月日', fr: 'âge précis', de: 'Genaues Alter', pt: 'idade exata', ko: '만 나이 (연령)', it: 'età esatta' },
  'date difference': { en: 'Date Difference', es: 'diferencia de fechas', ja: '日付日数差分', fr: 'différence entre deux dates', de: 'Datumsdifferenz', pt: 'diferença entre datas', ko: '날짜 간격 (D-Day)', it: 'differenza tra date' },
  'business days': { en: 'Business Days', es: 'días hábiles y laborales', ja: '営業日・稼働日', fr: 'jours ouvrés', de: 'Arbeitstage', pt: 'dias úteis', ko: '영업일 (근무일)', it: 'giorni lavorativi' },
  'time duration': { en: 'Time Duration', es: 'duración de tiempo', ja: '経過時間・期間', fr: 'durée de temps', de: 'Zeitdauer', pt: 'duração de tempo', ko: '소요 시간', it: 'durata' },
  'time zone': { en: 'Time Zone', es: 'zonas horarias', ja: 'タイムゾーン・世界時計', fr: 'fuseaux horaires', de: 'Zeitzonen', pt: 'fusos horários', ko: '세계 표준시', it: 'fusi orari' },
  'day of week': { en: 'Day of Week', es: 'día de la semana', ja: '曜日判定', fr: 'jour de la semaine', de: 'Wochentag', pt: 'dia da semana', ko: '요일 확인', it: 'giorno della settimana' },

  // Text & Writing
  'word counter': { en: 'Word Counter', es: 'contador de palabras', ja: '文字数・単語数カウント', fr: 'compteur de mots', de: 'Wortzähler', pt: 'contador de palavras', ko: '글자 수 세기', it: 'conteggio parole' },
  'character counter': { en: 'Character Counter', es: 'contador de caracteres', ja: '文字数カウント', fr: 'compteur de caractères', de: 'Zeichenzähler', pt: 'contador de caracteres', ko: '글자 수 계산기', it: 'conteggio caratteri' },
  'text diff': { en: 'Text Diff', es: 'comparador de texto (Diff)', ja: 'テキスト差分比較', fr: 'comparateur de texte (Diff)', de: 'Text-Vergleich (Diff)', pt: 'comparador de texto', ko: '텍스트 차이 비교 (Diff)', it: 'confronto testi (Diff)' },
  'case converter': { en: 'Case Converter', es: 'conversor de mayúsculas y minúsculas', ja: '大文字・小文字変換', fr: 'convertisseur de casse', de: 'Groß-/Kleinschreibung', pt: 'conversor de maiúsculas e minúsculas', ko: '대소문자 변환기', it: 'convertitore maiuscole e minuscole' },
  'lorem ipsum': { en: 'Lorem Ipsum', es: 'texto de relleno Lorem Ipsum', ja: 'ダミーテキスト（Lorem Ipsum）', fr: 'texte de faux Lorem Ipsum', de: 'Lorem Ipsum Blindtext', pt: 'texto de preenchimento Lorem Ipsum', ko: '로렘 입숨 (더미 텍스트)', it: 'testo riempitivo Lorem Ipsum' },
  'markdown to html': { en: 'Markdown to HTML', es: 'Markdown a HTML', ja: 'MarkdownからHTMLへ', fr: 'Markdown en HTML', de: 'Markdown zu HTML', pt: 'Markdown para HTML', ko: '마크다운을 HTML로', it: 'Markdown in HTML' },
  'html to markdown': { en: 'HTML to Markdown', es: 'HTML a Markdown', ja: 'HTMLからMarkdownへ', fr: 'HTML en Markdown', de: 'HTML zu Markdown', pt: 'HTML para Markdown', ko: 'HTML을 마크다운으로', it: 'HTML in Markdown' },

  // PDF & Documents
  'pdf merger': { en: 'PDF Merger', es: 'unir archivos PDF', ja: 'PDF結合', fr: 'fusionner des PDF', de: 'PDF zusammenfügen', pt: 'juntar PDF', ko: 'PDF 파일 합치기', it: 'unire PDF' },
  'pdf splitter': { en: 'PDF Splitter', es: 'dividir archivos PDF', ja: 'PDF分割', fr: 'diviser des PDF', de: 'PDF teilen', pt: 'dividir PDF', ko: 'PDF 파일 나누기', it: 'dividere PDF' },
  'pdf compressor': { en: 'PDF Compressor', es: 'comprimir archivos PDF', ja: 'PDF圧縮・軽量化', fr: 'compresser des PDF', de: 'PDF komprimieren', pt: 'comprimir PDF', ko: 'PDF 용량 줄이기', it: 'comprimere PDF' },
  'pdf to word': { en: 'PDF to Word', es: 'convertir PDF a Word', ja: 'PDFからWordへ変換', fr: 'convertir PDF en Word', de: 'PDF in Word umwandeln', pt: 'converter PDF para Word', ko: 'PDF를 Word로 변환', it: 'convertire PDF in Word' },
  'word to pdf': { en: 'Word to PDF', es: 'convertir Word a PDF', ja: 'WordからPDFへ変換', fr: 'convertir Word en PDF', de: 'Word in PDF umwandeln', pt: 'converter Word para PDF', ko: 'Word를 PDF로 변환', it: 'convertire Word in PDF' },
  'pptx to pdf': { en: 'PowerPoint to PDF', es: 'convertir PowerPoint a PDF', ja: 'PowerPointからPDFへ変換', fr: 'convertir PowerPoint en PDF', de: 'PowerPoint in PDF umwandeln', pt: 'converter PowerPoint para PDF', ko: 'PPT를 PDF로 변환', it: 'convertire PowerPoint in PDF' },
  'pdf to pptx': { en: 'PDF to PowerPoint', es: 'convertir PDF a PowerPoint', ja: 'PDFからPowerPointへ変換', fr: 'convertir PDF en PowerPoint', de: 'PDF in PowerPoint umwandeln', pt: 'converter PDF para PowerPoint', ko: 'PDF를 PPT로 변환', it: 'convertire PDF in PowerPoint' },

  // Images
  'image resizer': { en: 'Image Resizer', es: 'redimensionar imágenes', ja: '画像リサイズ・縮小拡大', fr: 'redimensionner des images', de: 'Bilder verkleinern', pt: 'redimensionar imagens', ko: '이미지 크기 조절', it: 'ridimensionare immagini' },
  'image compressor': { en: 'Image Compressor', es: 'comprimir imágenes', ja: '画像圧縮・軽量化', fr: 'compresser des images', de: 'Bildkomprimierung', pt: 'comprimir imagens', ko: '이미지 압축', it: 'comprimere immagini' },
  'image cropper': { en: 'Image Cropper', es: 'recortar imágenes', ja: '画像トリミング・切り抜き', fr: 'rogner des images', de: 'Bilder zuschneiden', pt: 'cortar imagens', ko: '이미지 자르기', it: 'ritagliare immagini' },
  'favicon': { en: 'Favicon Generator', es: 'generador de favicons', ja: 'ファビコン作成・変換', fr: 'générateur de favicons', de: 'Favicon-Generator', pt: 'gerador de favicons', ko: '파비콘 생성기', it: 'generatore di favicon' },

  // Developer Tools
  'json formatter': { en: 'JSON Formatter', es: 'formateador y validador JSON', ja: 'JSON整形・検証', fr: 'formateur et validateur JSON', de: 'JSON-Formatierer', pt: 'formatador e validador JSON', ko: 'JSON 포맷터 및 정렬', it: 'formattatore e validatore JSON' },
  'base64': { en: 'Base64', es: 'codificador y decodificador Base64', ja: 'Base64エンコード・デコード', fr: 'encodeur et décodeur Base64', de: 'Base64-Encoder & Decoder', pt: 'codificador e decodificador Base64', ko: 'Base64 인코더 및 디코더', it: 'codificatore e decodificatore Base64' },
  'url encoder': { en: 'URL Encoder', es: 'codificador y decodificador URL', ja: 'URLエンコード・デコード', fr: 'encodeur d\'URL', de: 'URL-Encoder & Decoder', pt: 'codificador de URL', ko: 'URL 인코더 및 디코더', it: 'codificatore URL' },
  'regex tester': { en: 'Regex Tester', es: 'probador de expresiones regulares (Regex)', ja: '正規表現テスター', fr: 'testeur d\'expressions régulières (Regex)', de: 'Regex-Tester', pt: 'testador de regex', ko: '정규식 (Regex) 테스터', it: 'tester di espressioni regolari (Regex)' },
  'html formatter': { en: 'HTML Formatter', es: 'formateador HTML', ja: 'HTML整形ツール', fr: 'formateur HTML', de: 'HTML-Formatierer', pt: 'formatador HTML', ko: 'HTML 코드 정렬기', it: 'formattatore HTML' },
  'css minifier': { en: 'CSS Minifier', es: 'minificador CSS', ja: 'CSS圧縮・軽量化', fr: 'minificateur CSS', de: 'CSS-Minifier', pt: 'minificador CSS', ko: 'CSS 압축기', it: 'minificatore CSS' },
  'js minifier': { en: 'JS Minifier', es: 'minificador JavaScript', ja: 'JavaScript圧縮・軽量化', fr: 'minificateur JavaScript', de: 'JavaScript-Minifier', pt: 'minificador JavaScript', ko: '자바스크립트 압축기', it: 'minificatore JavaScript' },

  // Everyday
  'fuel cost': { en: 'Fuel Cost', es: 'costo de gasolina y combustible', ja: 'ガソリン代・燃料費', fr: 'coût du carburant', de: 'Spritkosten', pt: 'custo de combustível', ko: '주유비 및 유류비', it: 'costo del carburante' },
  'gas mileage': { en: 'Gas Mileage', es: 'consumo de combustible y kilometraje', ja: '燃費計算', fr: 'consommation de carburant', de: 'Kraftstoffverbrauch', pt: 'consumo de combustível', ko: '자동차 연비', it: 'consumo carburante' },
  'qr code': { en: 'QR Code', es: 'códigos QR', ja: 'QRコード作成', fr: 'codes QR', de: 'QR-Codes', pt: 'códigos QR', ko: 'QR 코드 생성', it: 'codici QR' },
  'barcode': { en: 'Barcode', es: 'códigos de barras', ja: 'バーコード作成', fr: 'codes-barres', de: 'Barcodes', pt: 'códigos de barras', ko: '바코드 생성', it: 'codici a barre' },
  'uuid': { en: 'UUID Generator', es: 'generador de UUID y GUID', ja: 'UUID/GUID生成', fr: 'générateur d\'UUID/GUID', de: 'UUID/GUID-Generator', pt: 'gerador de UUID e GUID', ko: 'UUID/GUID 생성기', it: 'generatore UUID e GUID' },
  'random number': { en: 'Random Number', es: 'números aleatorios', ja: '乱数・ランダム数字作成', fr: 'nombres aléatoires', de: 'Zufallszahlen', pt: 'números aleatórios', ko: '난수 (랜덤 숫자)', it: 'numeri casuali' },
  'color picker': { en: 'Color Picker', es: 'selector de color HEX y RGB', ja: 'カラーピッカー（色選択）', fr: 'sélecteur de couleurs HEX/RGB', de: 'Farbauswahl (Color Picker)', pt: 'seletor de cores HEX e RGB', ko: '색상 선택기 (컬러 피커)', it: 'selettore colori HEX e RGB' }
}

/**
 * High-volume tool curated overrides for perfect SEO Titles and Descriptions
 */
const CURATED_TOOL_TRANSLATIONS: Record<string, Partial<Record<Locale, { name: string; desc?: string }>>> = {
  'percentage-calculator': {
    es: { name: 'Calculadora de porcentaje', desc: 'Calcula porcentajes, aumentos, disminuciones y diferencias porcentuales rápidamente en línea sin registro.' },
    ja: { name: 'パーセント計算機', desc: '割合、パーセント増減、比率の計算をブラウザ上で素早く安全に無料で行えます。' },
    fr: { name: 'Calculateur de pourcentage', desc: 'Calculez facilement des pourcentages, augmentations, diminutions et pourcentages de différence en ligne.' },
    de: { name: 'Prozentrechner', desc: 'Berechnen Sie Prozentsätze, prozentuale Zunahmen, Abnahmen und Differenzen schnell und kostenlos online.' },
    pt: { name: 'Calculadora de porcentagem', desc: 'Calcule porcentagens, aumento, diminuição e diferenças de porcentagem online com rapidez e precisão.' },
    ko: { name: '백분율 계산기', desc: '퍼센트, 증가율, 감소율 및 비율을 브라우저에서 즉시 계산하는 무료 온라인 도구입니다.' },
    it: { name: 'Calcolatore percentuale', desc: 'Calcola percentuali, aumenti, riduzioni e differenze percentuali in modo rapido e gratuito online.' }
  },
  'how-long-will-my-money-last-calculator': {
    es: { name: 'Calculadora de duración de dinero y ahorros', desc: 'Calcula cuántos años y meses durarán tus ahorros o jubilación según retiros mensuales, inflación y rendimiento.' },
    ja: { name: '老後資金・貯金寿命計算機', desc: '毎月の生活費や引き出し額、インフレ率、利回りから、貯金や退職資金が何年持つかを正確にシミュレーションします。' },
    fr: { name: 'Calculateur de longévité de l\'épargne et retraite', desc: 'Calculez combien d\'années dureront vos économies ou votre retraite selon vos retraits, l\'inflation et le rendement.' },
    de: { name: 'Ersparnis- & Vermögensrechner (Wie lange reicht mein Geld?)', desc: 'Berechnen Sie, wie viele Jahre und Monate Ihr Erspartes im Ruhestand bei monatlicher Entnahme und Inflation reicht.' },
    pt: { name: 'Calculadora de quanto tempo vai durar o dinheiro', desc: 'Descubra quantos anos e meses sua reserva financeira ou aposentadoria vai durar com saques mensais e inflação.' },
    ko: { name: '은퇴 자금 수명 계산기 (내 돈은 얼마나 갈까?)', desc: '현재 보유 자산, 월 지출액, 투자 수익률, 물가상승률을 기반으로 은퇴 자금이 몇 년 몇 개월 동안 유지되는지 계산합니다.' },
    it: { name: 'Calcolatore di durata dei risparmi', desc: 'Calcola quanti anni e mesi dureranno i tuoi risparmi o la pensione in base a prelievi mensili, inflazione e rendimenti.' }
  },
  'money-counter': {
    es: { name: 'Contador de dinero y caja registradora', desc: 'Cuenta billetes y monedas con totales instantáneos, deducción de fondo de caja y recibos de depósito.' },
    ja: { name: '金種計算機・レジ現金カウンター', desc: '紙幣や硬貨の枚数を入力して合計金額を一瞬で計算。釣り銭準備金の控除や差額確認も可能です。' },
    fr: { name: 'Compteur d\'argent et de caisse', desc: 'Comptez billets et pièces avec totaux immédiats, déduction de fond de caisse et bordereau de dépôt.' },
    de: { name: 'Geldzähler & Kassenrechner', desc: 'Zählen Sie Geldscheine und Münzen mit sofortiger Gesamtsumme, Kassenbestand-Abzug und Kassenabschluss.' },
    pt: { name: 'Contador de dinheiro e caixa', desc: 'Conte cédulas e moedas com totais imediatos, dedução de fundo de troco e comprovante de depósito.' },
    ko: { name: '금종 계산기 & 현금 정산기', desc: '지폐와 동전 권종별 수량을 입력하여 총액을 즉시 계산하고 시재금 공제 및 마감 정산을 돕습니다.' },
    it: { name: 'Conta denaro e cassa', desc: 'Conta banconote e monete con totali istantanei, detrazione del fondo cassa e scontrino di deposito.' }
  },
  'pdf-merger': {
    es: { name: 'Unir PDF', desc: 'Combina múltiples archivos PDF en un único documento de forma rápida, privada y sin límites.' },
    ja: { name: 'PDF結合ツール', desc: '複数のPDFファイルをブラウザ上で素早く安全に1つのPDFファイルに結合します。' },
    fr: { name: 'Fusionner PDF', desc: 'Combinez plusieurs fichiers PDF en un seul document de manière sécurisée et gratuite.' },
    de: { name: 'PDF zusammenfügen', desc: 'Fügen Sie mehrere PDF-Dateien kostenlos und privat in Ihrem Browser zu einem Dokument zusammen.' },
    pt: { name: 'Juntar PDF', desc: 'Combine vários arquivos PDF em um único documento de forma segura e sem limites.' },
    ko: { name: 'PDF 합치기 (병합 도구)', desc: '여러 개의 PDF 파일을 하나의 문서로 브라우저에서 안전하게 병합하는 무료 도구입니다.' },
    it: { name: 'Unisci PDF', desc: 'Combina più file PDF in un unico documento in modo rapido, sicuro e gratuito.' }
  },
  'pdf-compressor': {
    es: { name: 'Comprimir PDF', desc: 'Reduce el tamaño de tus archivos PDF manteniendo la calidad del texto y de las imágenes.' },
    ja: { name: 'PDF圧縮ツール', desc: '画質を保ちながらPDFファイルのサイズを小さく軽量化します。' },
    fr: { name: 'Compresser PDF', desc: 'Réduisez la taille de vos fichiers PDF tout en préservant la netteté et la qualité visuelle.' },
    de: { name: 'PDF komprimieren', desc: 'Verkleinern Sie PDF-Dateigrößen bei gleichbleibender Lesbarkeit und Qualität.' },
    pt: { name: 'Comprimir PDF', desc: 'Reduza o tamanho de documentos PDF mantendo alta resolução e qualidade visual.' },
    ko: { name: 'PDF 압축기', desc: '화질 손실 없이 PDF 파일 용량을 최적화하여 가볍게 줄여주는 무료 도구입니다.' },
    it: { name: 'Comprimi PDF', desc: 'Riduci la dimensione dei file PDF mantenendo la leggibilità e la qualità.' }
  },
  'word-counter': {
    es: { name: 'Contador de palabras y caracteres', desc: 'Cuenta palabras, caracteres, oraciones y tiempo de lectura de cualquier texto en tiempo real.' },
    ja: { name: '文字数・単語数カウント', desc: '入力した文章の文字数、単語数、行数、想定読了時間をリアルタイムで計測します。' },
    fr: { name: 'Compteur de mots et caractères', desc: 'Comptez les mots, caractères, phrases et temps de lecture de votre texte en temps réel.' },
    de: { name: 'Wort- & Zeichenzähler', desc: 'Zählen Sie Wörter, Zeichen, Sätze und geschätzte Lesezeit in Echtzeit.' },
    pt: { name: 'Contador de palavras e caracteres', desc: 'Conte palavras, caracteres, frases e tempo de leitura de qualquer texto em tempo real.' },
    ko: { name: '글자 수 및 단어 수 세기', desc: '공백 포함/제외 글자 수, 단어 수, 문장 수 및 읽기 시간을 실시간으로 측정합니다.' },
    it: { name: 'Conteggio parole e caratteri', desc: 'Conta parole, caratteri, frasi e tempo di lettura del tuo testo in tempo reale.' }
  },
  'qr-code-generator': {
    es: { name: 'Generador de códigos QR', desc: 'Crea códigos QR personalizados para URLs, WiFi, texto y contactos de forma instantánea.' },
    ja: { name: 'QRコード作成・生成ツール', desc: 'URL、Wi-Fi接続、テキスト、連絡先用の高解像度QRコードを即座に作成・ダウンロードできます。' },
    fr: { name: 'Générateur de code QR', desc: 'Créez des codes QR personnalisés pour liens, WiFi, texte et coordonnées instantanément.' },
    de: { name: 'QR-Code-Generator', desc: 'Erstellen Sie kostenlose QR-Codes für URLs, WLAN, Texte und vCards zum sofortigen Download.' },
    pt: { name: 'Gerador de QR Code', desc: 'Crie QR codes personalizados para links, Wi-Fi, textos e contatos instantaneamente.' },
    ko: { name: 'QR 코드 생성기', desc: '웹사이트 URL, 와이파이, 텍스트, 명함용 고화질 QR 코드를 즉시 생성하고 다운로드하세요.' },
    it: { name: 'Generatore di codici QR', desc: 'Crea codici QR personalizzati per link, Wi-Fi, testo e biglietti da visita all\'istante.' }
  }
}

/**
 * Returns localized tool metadata (Title, Description, Keywords, HowTo)
 */
export function getLocalizedTool(tool: ToolItem, locale: Locale) {
  if (locale === DEFAULT_LOCALE) {
    let titleTag = `${tool.name} | TTech`
    if (titleTag.length + ' (Online)'.length <= 60) {
      titleTag = `${tool.name} (Online) | TTech`
    } else if (titleTag.length > 60) {
      titleTag = `${tool.name.slice(0, 52)} | TTech`
    }
    return {
      name: tool.name,
      description: tool.description,
      longDescription: tool.longDescription || tool.description,
      titleTag,
      metaDescription: tool.description,
      keywords: tool.keywords || []
    }
  }

  // 1. Check curated list first
  const curated = CURATED_TOOL_TRANSLATIONS[tool.slug]?.[locale]
  let localizedName = curated?.name || ''
  let localizedDesc = curated?.desc || ''

  // 2. Intelligent semantic parser for all tools
  if (!localizedName) {
    const rawName = tool.name
    const lowerName = rawName.toLowerCase()

    // Pattern A: "X to Y Converter"
    const toMatch = rawName.match(/^(.+?)\s+to\s+(.+?)\s+Converter$/i)
    if (toMatch) {
      const fromPart = toMatch[1].trim()
      const toPart = toMatch[2].trim()
      switch (locale) {
        case 'es': localizedName = `Conversor de ${fromPart} a ${toPart}`; break
        case 'ja': localizedName = `${fromPart}から${toPart}への変換ツール`; break
        case 'fr': localizedName = `Convertisseur de ${fromPart} en ${toPart}`; break
        case 'de': localizedName = `${fromPart} zu ${toPart} Konverter`; break
        case 'pt': localizedName = `Conversor de ${fromPart} para ${toPart}`; break
        case 'ko': localizedName = `${fromPart} → ${toPart} 변환기`; break
        case 'it': localizedName = `Convertitore da ${fromPart} a ${toPart}`; break
      }
    }

    // Pattern B: Look up semantic topic terms
    if (!localizedName) {
      let matchedTerm: string | null = null
      let matchedLocTerm: string | null = null

      for (const [key, map] of Object.entries(TOPIC_TERMS)) {
        if (lowerName.includes(key)) {
          matchedTerm = key
          matchedLocTerm = map[locale]
          break
        }
      }

      if (matchedLocTerm) {
        // Construct grammatical name based on suffix
        if (lowerName.includes('calculator')) {
          switch (locale) {
            case 'es': localizedName = `Calculadora de ${matchedLocTerm}`; break
            case 'ja': localizedName = `${matchedLocTerm} 計算機`; break
            case 'fr': localizedName = `Calculateur de ${matchedLocTerm}`; break
            case 'de': localizedName = `${matchedLocTerm}-Rechner`; break
            case 'pt': localizedName = `Calculadora de ${matchedLocTerm}`; break
            case 'ko': localizedName = `${matchedLocTerm} 계산기`; break
            case 'it': localizedName = `Calcolatore di ${matchedLocTerm}`; break
          }
        } else if (lowerName.includes('generator')) {
          switch (locale) {
            case 'es': localizedName = `Generador de ${matchedLocTerm}`; break
            case 'ja': localizedName = `${matchedLocTerm} 作成ツール`; break
            case 'fr': localizedName = `Générateur de ${matchedLocTerm}`; break
            case 'de': localizedName = `${matchedLocTerm}-Generator`; break
            case 'pt': localizedName = `Gerador de ${matchedLocTerm}`; break
            case 'ko': localizedName = `${matchedLocTerm} 생성기`; break
            case 'it': localizedName = `Generatore di ${matchedLocTerm}`; break
          }
        } else if (lowerName.includes('converter')) {
          switch (locale) {
            case 'es': localizedName = `Conversor de ${matchedLocTerm}`; break
            case 'ja': localizedName = `${matchedLocTerm} 変換ツール`; break
            case 'fr': localizedName = `Convertisseur de ${matchedLocTerm}`; break
            case 'de': localizedName = `${matchedLocTerm}-Konverter`; break
            case 'pt': localizedName = `Conversor de ${matchedLocTerm}`; break
            case 'ko': localizedName = `${matchedLocTerm} 변환기`; break
            case 'it': localizedName = `Convertitore di ${matchedLocTerm}`; break
          }
        } else if (lowerName.includes('counter')) {
          switch (locale) {
            case 'es': localizedName = `Contador de ${matchedLocTerm}`; break
            case 'ja': localizedName = `${matchedLocTerm} カウンター`; break
            case 'fr': localizedName = `Compteur de ${matchedLocTerm}`; break
            case 'de': localizedName = `${matchedLocTerm}-Zähler`; break
            case 'pt': localizedName = `Contador de ${matchedLocTerm}`; break
            case 'ko': localizedName = `${matchedLocTerm} 카운터`; break
            case 'it': localizedName = `Contatore di ${matchedLocTerm}`; break
          }
        } else if (lowerName.includes('checker') || lowerName.includes('tester') || lowerName.includes('validator')) {
          switch (locale) {
            case 'es': localizedName = `Comprobador de ${matchedLocTerm}`; break
            case 'ja': localizedName = `${matchedLocTerm} 検証ツール`; break
            case 'fr': localizedName = `Vérificateur de ${matchedLocTerm}`; break
            case 'de': localizedName = `${matchedLocTerm}-Prüfer`; break
            case 'pt': localizedName = `Verificador de ${matchedLocTerm}`; break
            case 'ko': localizedName = `${matchedLocTerm} 검사기`; break
            case 'it': localizedName = `Verificatore di ${matchedLocTerm}`; break
          }
        } else if (lowerName.includes('compressor')) {
          switch (locale) {
            case 'es': localizedName = `Compresor de ${matchedLocTerm}`; break
            case 'ja': localizedName = `${matchedLocTerm} 圧縮ツール`; break
            case 'fr': localizedName = `Compresseur de ${matchedLocTerm}`; break
            case 'de': localizedName = `${matchedLocTerm}-Komprimierer`; break
            case 'pt': localizedName = `Compressor de ${matchedLocTerm}`; break
            case 'ko': localizedName = `${matchedLocTerm} 압축기`; break
            case 'it': localizedName = `Compressore di ${matchedLocTerm}`; break
          }
        } else {
          localizedName = matchedLocTerm
        }
      }
    }

    // Fallback: If still unmatched, use localized generic type
    if (!localizedName) {
      if (lowerName.includes('calculator')) {
        const noun = rawName.replace(/calculator/i, '').trim()
        switch (locale) {
          case 'es': localizedName = `Calculadora de ${noun}`; break
          case 'ja': localizedName = `${noun} 計算機`; break
          case 'fr': localizedName = `Calculateur de ${noun}`; break
          case 'de': localizedName = `${noun}-Rechner`; break
          case 'pt': localizedName = `Calculadora de ${noun}`; break
          case 'ko': localizedName = `${noun} 계산기`; break
          case 'it': localizedName = `Calcolatore di ${noun}`; break
        }
      } else if (lowerName.includes('converter')) {
        const noun = rawName.replace(/converter/i, '').trim()
        switch (locale) {
          case 'es': localizedName = `Conversor de ${noun}`; break
          case 'ja': localizedName = `${noun} 変換ツール`; break
          case 'fr': localizedName = `Convertisseur de ${noun}`; break
          case 'de': localizedName = `${noun}-Konverter`; break
          case 'pt': localizedName = `Conversor de ${noun}`; break
          case 'ko': localizedName = `${noun} 변환기`; break
          case 'it': localizedName = `Convertitore di ${noun}`; break
        }
      } else if (lowerName.includes('generator')) {
        const noun = rawName.replace(/generator/i, '').trim()
        switch (locale) {
          case 'es': localizedName = `Generador de ${noun}`; break
          case 'ja': localizedName = `${noun} 作成ツール`; break
          case 'fr': localizedName = `Générateur de ${noun}`; break
          case 'de': localizedName = `${noun}-Generator`; break
          case 'pt': localizedName = `Gerador de ${noun}`; break
          case 'ko': localizedName = `${noun} 생성기`; break
          case 'it': localizedName = `Generatore di ${noun}`; break
        }
      } else {
        localizedName = rawName
      }
    }
  }

  // Capitalize first character of localized name cleanly
  if (localizedName && localizedName.length > 0) {
    localizedName = localizedName.charAt(0).toUpperCase() + localizedName.slice(1)
  }

  // Build high-quality native description
  if (!localizedDesc) {
    switch (locale) {
      case 'es':
        localizedDesc = `Utiliza ${localizedName} gratis en línea. Cálculos rápidos, precisos y 100% privados en tu navegador sin registro.`
        break
      case 'ja':
        localizedDesc = `無料の${localizedName}。登録不要でブラウザ上で即座に高精度な計算や変換を安全に実行できます。`
        break
      case 'fr':
        localizedDesc = `Utilisez notre ${localizedName} gratuit en ligne. Résultats rapides, précis et confidentiels directement dans votre navigateur.`
        break
      case 'de':
        localizedDesc = `Nutzen Sie den kostenlosen Online-${localizedName}. Schnelle, präzise und 100% private Berechnungen direkt im Browser.`
        break
      case 'pt':
        localizedDesc = `Use a ${localizedName} grátis online. Cálculos rápidos, precisos e 100% privados no seu navegador sem cadastro.`
        break
      case 'ko':
        localizedDesc = `100% 무료 온라인 ${localizedName}. 회원가입 없이 브라우저에서 빠르고 정확하며 안전하게 실행하세요.`
        break
      case 'it':
        localizedDesc = `Usa il nostro ${localizedName} gratuito online. Risultati rapidi, precisi e 100% privati direttamente nel tuo browser.`
        break
      default:
        localizedDesc = `${localizedName} - Free & instant online tool. Zero server uploads.`
    }
  }

  // Format SEO Title Tag under 60 chars
  let titleTag = `${localizedName} | TTech`
  if (titleTag.length > 60) {
    titleTag = localizedName.slice(0, 52) + ' | TTech'
  }

  return {
    name: localizedName,
    description: localizedDesc,
    longDescription: `${localizedName}. ${localizedDesc}`,
    titleTag,
    metaDescription: localizedDesc.slice(0, 155),
    keywords: [
      localizedName.toLowerCase(),
      `${localizedName.toLowerCase()} online`,
      tool.slug
    ]
  }
}

/**
 * Returns localized category metadata
 */
export function getLocalizedCategory(category: CategoryItem, locale: Locale) {
  const catData = CATEGORY_LOCALIZED[category.id]?.[locale]
  if (catData) {
    return {
      name: catData.name,
      description: catData.description,
      titleTag: `${catData.name} | TTech`
    }
  }
  return {
    name: category.name,
    description: category.description,
    titleTag: `${category.name} Tools | TTech`
  }
}

/**
 * Returns UI strings for a given locale
 */
export function getLocalizedUi(locale: Locale): UiStrings {
  return UI_TRANSLATIONS[locale] || UI_TRANSLATIONS.en
}
