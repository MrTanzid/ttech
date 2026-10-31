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
    contactUs: 'Contact Us'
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
    contactUs: 'Contacto'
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
    contactUs: 'お問い合わせ'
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
    contactUs: 'Contactez-nous'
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
    contactUs: 'Kontakt'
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
    contactUs: 'Fale conosco'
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
    contactUs: '문의하기'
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
    contactUs: 'Contattaci'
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
 * Curated translations for high-volume tools
 */
const CURATED_TOOL_TRANSLATIONS: Record<string, Partial<Record<Locale, { name: string; desc?: string }>>> = {
  'percentage-calculator': {
    es: { name: 'Calculadora de porcentaje', desc: 'Calcula porcentajes, aumento, disminución y diferencias porcentuales rápidamente en línea.' },
    ja: { name: 'パーセント計算機', desc: '割合、パーセント増減、比率の計算をブラウザ上で素早く安全に行えます。' },
    fr: { name: 'Calculateur de pourcentage', desc: 'Calculez facilement des pourcentages, augmentations, diminutions et pourcentages de différence en ligne.' },
    de: { name: 'Prozentrechner', desc: 'Berechnen Sie Prozentsätze, prozentuale Zunahmen, Abnahmen und Differenzen schnell und kostenlos online.' },
    pt: { name: 'Calculadora de porcentagem', desc: 'Calcule porcentagens, aumento, diminuição e diferenças de porcentagem online com rapidez.' },
    ko: { name: '백분율 계산기', desc: '퍼센트, 증가율, 감소율 및 비율을 브라우저에서 즉시 계산하는 무료 도구입니다.' },
    it: { name: 'Calcolatore percentuale', desc: 'Calcola percentuali, aumenti, riduzioni e differenze percentuali in modo rapido e gratuito online.' }
  },
  'how-long-will-my-money-last-calculator': {
    es: { name: 'Calculadora de duración de dinero y ahorros', desc: 'Calcula cuántos años y meses durarán tus ahorros o jubilación según retiros, inflación y rendimiento.' },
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
 * Intelligent suffix / noun map to translate generic tool names cleanly
 */
const NOUN_REPLACEMENTS: Record<Locale, Record<string, string>> = {
  en: {},
  es: {
    Calculator: 'Calculadora de',
    Converter: 'Conversor de',
    Generator: 'Generador de',
    Compressor: 'Compresor de',
    Merger: 'Unidor de',
    Splitter: 'Divisor de',
    Counter: 'Contador de',
    Checker: 'Comprobador de',
    Validator: 'Validador de',
    Formatter: 'Formateador de',
    Editor: 'Editor de',
    Viewer: 'Visor de'
  },
  ja: {
    Calculator: '計算機',
    Converter: '変換ツール',
    Generator: '作成ツール',
    Compressor: '圧縮ツール',
    Merger: '結合ツール',
    Splitter: '分割ツール',
    Counter: 'カウントツール',
    Checker: '確認ツール',
    Validator: '検証ツール',
    Formatter: '整形ツール',
    Editor: '編集ツール',
    Viewer: '閲覧ツール'
  },
  fr: {
    Calculator: 'Calculateur de',
    Converter: 'Convertisseur de',
    Generator: 'Générateur de',
    Compressor: 'Compresseur de',
    Merger: 'Fusionneur de',
    Splitter: 'Diviseur de',
    Counter: 'Compteur de',
    Checker: 'Vérificateur de',
    Validator: 'Validateur de',
    Formatter: 'Formateur de',
    Editor: 'Éditeur de',
    Viewer: 'Visualiseur de'
  },
  de: {
    Calculator: 'Rechner',
    Converter: 'Konverter',
    Generator: 'Generator',
    Compressor: 'Komprimierer',
    Merger: 'Zusammenfüger',
    Splitter: 'Teiler',
    Counter: 'Zähler',
    Checker: 'Prüfer',
    Validator: 'Validator',
    Formatter: 'Formatierer',
    Editor: 'Editor',
    Viewer: 'Viewer'
  },
  pt: {
    Calculator: 'Calculadora de',
    Converter: 'Conversor de',
    Generator: 'Gerador de',
    Compressor: 'Compressor de',
    Merger: 'Juntador de',
    Splitter: 'Divisor de',
    Counter: 'Contador de',
    Checker: 'Verificador de',
    Validator: 'Validador de',
    Formatter: 'Formatador de',
    Editor: 'Editor de',
    Viewer: 'Visualizador de'
  },
  ko: {
    Calculator: '계산기',
    Converter: '변환기',
    Generator: '생성기',
    Compressor: '압축기',
    Merger: '병합기',
    Splitter: '분할기',
    Counter: '카운터',
    Checker: '검사기',
    Validator: '유효성 검사기',
    Formatter: '포맷터',
    Editor: '편집기',
    Viewer: '뷰어'
  },
  it: {
    Calculator: 'Calcolatore di',
    Converter: 'Convertitore di',
    Generator: 'Generatore di',
    Compressor: 'Compressore di',
    Merger: 'Unione di',
    Splitter: 'Divisore di',
    Counter: 'Contatore di',
    Checker: 'Verificatore di',
    Validator: 'Validatore di',
    Formatter: 'Formattatore di',
    Editor: 'Editor di',
    Viewer: 'Visualizzatore di'
  }
}

/**
 * Returns localized tool metadata (Title, Description, Keywords, HowTo)
 */
export function getLocalizedTool(tool: ToolItem, locale: Locale) {
  if (locale === DEFAULT_LOCALE) {
    return {
      name: tool.name,
      description: tool.description,
      longDescription: tool.longDescription || tool.description,
      titleTag: `${tool.name} (Free & Online) | TTech`,
      metaDescription: tool.description,
      keywords: tool.keywords || []
    }
  }

  // Check curated list first
  const curated = CURATED_TOOL_TRANSLATIONS[tool.slug]?.[locale]
  let localizedName = curated?.name || ''
  let localizedDesc = curated?.desc || ''

  if (!localizedName) {
    // Generate natural localized name based on terms
    const replacements = NOUN_REPLACEMENTS[locale] || {}
    let nameDraft = tool.name
    for (const [enTerm, locTerm] of Object.entries(replacements)) {
      if (nameDraft.includes(enTerm)) {
        if (locale === 'ja' || locale === 'ko' || locale === 'de') {
          nameDraft = nameDraft.replace(enTerm, '').trim() + ' ' + locTerm
        } else {
          nameDraft = locTerm + ' ' + nameDraft.replace(enTerm, '').trim()
        }
        break
      }
    }
    localizedName = nameDraft
  }

  const ui = UI_TRANSLATIONS[locale]
  if (!localizedDesc) {
    localizedDesc = `${localizedName} - ${ui.freeAndInstant}. ${ui.privateGuarantee}`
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
      `${localizedName.toLowerCase()} gratis`,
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
      titleTag: `${catData.name} - Herramientas y Calculadoras | TTech`.replace('Herramientas y Calculadoras', catData.name)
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

