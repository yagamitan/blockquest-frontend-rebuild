import {worldLabels} from "./world-labels";
import {teamLabels} from "./team-labels";
import { faceLabels } from "./face-labels";
import { extraLabels } from "./extra-ui";
import { catalog, descriptions } from "./catalog";
export const languages = [
  ["en", "English"], ["zh", "简体中文"], ["zh-Hant", "繁體中文"],
  ["es", "Español"], ["ja", "日本語"], ["ko", "한국어"], ["de", "Deutsch"], ["fr", "Français"],
];
const words = {
  "Try the first lesson of each path and its quiz as a guest. Records and rewards are not saved. Register to unlock the full paths and save progress.": [
    "访客可体验每条学习路线的第一课及测验。记录和奖励不会保存。注册后可解锁完整路线并保存进度。",
    "訪客可體驗每條學習路線的第一課及測驗。記錄和獎勵不會儲存。註冊後可解鎖完整路線並儲存進度。",
    "Como invitado puedes probar la primera lección y su cuestionario de cada ruta. No se guardan registros ni recompensas. Regístrate para desbloquear las rutas completas.",
    "ゲストは各学習ルートの最初のレッスンとクイズを体験できます。記録や報酬は保存されません。登録すると全ルートを解放できます。",
    "게스트는 각 경로의 첫 수업과 퀴즈를 체험할 수 있습니다. 기록과 보상은 저장되지 않습니다. 가입하면 전체 경로를 열고 진행 상황을 저장할 수 있습니다.",
    "Als Gast kannst du die erste Lektion und das Quiz jedes Lernpfads ausprobieren. Ergebnisse und Belohnungen werden nicht gespeichert. Registriere dich für alle Lektionen.",
    "En tant qu’invité, essayez la première leçon et son quiz de chaque parcours. Les résultats et récompenses ne sont pas enregistrés. Inscrivez-vous pour tout débloquer."
  ],
  "Register to unlock": ["注册后解锁","註冊後解鎖","Regístrate para desbloquear","登録して解除","가입 후 잠금 해제","Zum Freischalten registrieren","Inscrivez-vous pour débloquer"],
  "Trial chapter locked": ["试学章节已锁定","試學章節已鎖定","Capítulo de prueba bloqueado","体験版の章はロック中","체험 수업 잠김","Testkapitel gesperrt","Chapitre d’essai verrouillé"],
  "Register to unlock the rest of this learning path.": ["注册后解锁该路线的其余课程。","註冊後解鎖此路線的其餘課程。","Regístrate para desbloquear el resto de esta ruta.","登録するとこのルートの続きを解放できます。","가입하면 이 경로의 나머지 수업이 열립니다.","Registriere dich, um diesen Lernpfad freizuschalten.","Inscrivez-vous pour débloquer la suite du parcours."],
  "Arcade Hall": ["街机大厅","街機大廳","Sala arcade","アーケードホール","아케이드 홀","Arcade-Halle","Salle d’arcade"],
  "Take a break with crypto-themed games and challenges.": ["体验加密主题小游戏与挑战，放松一下。","體驗加密主題小遊戲與挑戰，放鬆一下。","Descansa con juegos y desafíos de criptografía.","暗号資産をテーマにしたゲームやチャレンジでひと休み。","암호화폐 테마 게임과 도전으로 잠시 쉬어 가세요.","Entspanne dich mit Krypto-Spielen und Herausforderungen.","Faites une pause avec des jeux et défis crypto."],
  "Explore games": ["探索游戏","探索遊戲","Explorar juegos","ゲームを見る","게임 둘러보기","Spiele entdecken","Découvrir les jeux"],
  Menu: ["菜单","選單","Menú","メニュー","메뉴","Menü","Menu"],
  "Guest mode": ["访客模式","訪客模式","Modo invitado","ゲストモード","게스트 모드","Gastmodus","Mode invité"],
  "Explore lessons and try quizzes as a guest. Your progress, scores and rewards will not be saved. Create an account to keep your records and unlock account features.": [
    "访客可以学习课程并体验测验。学习进度、分数和奖励不会保存。注册账号即可保存记录并使用账号功能。",
    "訪客可以學習課程並體驗測驗。學習進度、分數和獎勵不會儲存。註冊帳號即可儲存記錄並使用帳號功能。",
    "Como invitado puedes explorar lecciones y probar cuestionarios. El progreso, las puntuaciones y las recompensas no se guardarán. Crea una cuenta para guardar tus registros.",
    "ゲストはレッスンやクイズを試せます。進捗、スコア、報酬は保存されません。記録を残すにはアカウントを作成してください。",
    "게스트는 강의와 퀴즈를 이용할 수 있습니다. 진행 상황, 점수, 보상은 저장되지 않습니다. 기록을 저장하려면 계정을 만드세요.",
    "Als Gast kannst du Lektionen und Quiz ausprobieren. Fortschritt, Punkte und Belohnungen werden nicht gespeichert. Erstelle ein Konto, um deine Daten zu speichern.",
    "En tant qu’invité, vous pouvez consulter les leçons et essayer les quiz. La progression, les scores et les récompenses ne sont pas enregistrés. Créez un compte pour conserver vos résultats."
  ],
  Learn: ["学习","學習","Aprender","学習","학습","Lernen","Apprendre"],
  Quests: ["任务","任務","Misiones","クエスト","퀘스트","Aufgaben","Quêtes"],
  Challenges: ["挑战","挑戰","Desafíos","チャレンジ","도전","Herausforderungen","Défis"],
  Practice: ["练习","練習","Práctica","練習","연습","Übung","Pratique"],
  World: ["世界","世界","Mundo","ワールド","세계","Welt","Monde"],
  Arena: ["竞技场","競技場","Arena","アリーナ","경기장","Arena","Arène"],
  Academy: ["学院社区","學院社群","Academia","アカデミー","아카데미","Akademie","Académie"],
  Arcade: ["街机","街機","Arcade","アーケード","아케이드","Spielhalle","Arcade"],
  Shop: ["商店","商店","Tienda","ショップ","상점","Shop","Boutique"],
  Leaderboard: ["排行榜","排行榜","Clasificación","ランキング","순위표","Rangliste","Classement"],
  Profile: ["个人资料","個人資料","Perfil","プロフィール","프로필","Profil","Profil"],
  Membership: ["会员","會員","Membresía","メンバーシップ","멤버십","Mitgliedschaft","Abonnement"],
  News: ["新闻","新聞","Noticias","ニュース","뉴스","Nachrichten","Actualités"],
  About: ["关于我们","關於我們","Acerca de","概要","소개","Über uns","À propos"],
  Contact: ["联系我们","聯絡我們","Contacto","お問い合わせ","문의","Kontakt","Contact"],
  Learning: ["学习","學習","Aprendizaje","学習","학습","Lernen","Apprentissage"],
  "Play & Progress": ["游戏与进度","遊戲與進度","Juego y progreso","ゲームと進捗","게임과 진행","Spiel und Fortschritt","Jeu et progression"],
  "Log in": ["登录","登入","Iniciar sesión","ログイン","로그인","Anmelden","Connexion"],
  Register: ["注册","註冊","Registrarse","登録","가입","Registrieren","Inscription"],
  "Log out": ["退出登录","登出","Cerrar sesión","ログアウト","로그아웃","Abmelden","Déconnexion"],
  "Main Quest": ["主线任务","主線任務","Misión principal","メインクエスト","메인 퀘스트","Hauptquest","Quête principale"],
  "Side Quests": ["支线任务","支線任務","Misiones secundarias","サイドクエスト","서브 퀘스트","Nebenquests","Quêtes annexes"],
  "Open Lesson": ["打开课程","開啟課程","Abrir lección","レッスンを開く","수업 열기","Lektion öffnen","Ouvrir la leçon"],
  "Review Lesson": ["复习课程","複習課程","Repasar lección","復習する","수업 복습","Lektion wiederholen","Revoir la leçon"],
  "Open path": ["打开路线","開啟路線","Abrir ruta","学習ルートを開く","경로 열기","Lernpfad öffnen","Ouvrir le parcours"],
  "Log in to explore": ["登录后探索","登入後探索","Inicia sesión para explorar","ログインして探索","로그인 후 탐색","Zum Erkunden anmelden","Connectez-vous pour explorer"],
  "Coming soon": ["即将开放","即將開放","Próximamente","近日公開","공개 예정","Demnächst","Bientôt disponible"],
  "Continue quest": ["继续任务","繼續任務","Continuar misión","クエストを続ける","퀘스트 계속","Quest fortsetzen","Continuer la quête"],
  "B’s Guide": ["B先生的指南","B先生的指南","Guía de B","B先生のガイド","B 선생님의 가이드","B’s Leitfaden","Le guide de B"],
  "Course progress": ["课程进度","課程進度","Progreso del curso","学習の進捗","수업 진행률","Kursfortschritt","Progression du cours"],
  "Academy Hall": ["学院大厅","學院大廳","Sala de la academia","アカデミーホール","아카데미 홀","Akademiehalle","Hall de l’académie"],
  "Community feed": ["社区动态","社群動態","Muro comunitario","コミュニティ","커뮤니티 피드","Community-Feed","Fil communautaire"],
  "Friends & requests": ["好友与请求","好友與請求","Amigos y solicitudes","友達と申請","친구 및 요청","Freunde und Anfragen","Amis et demandes"],
  "Find explorers": ["寻找探索者","尋找探索者","Buscar exploradores","探索者を探す","탐험가 찾기","Entdecker suchen","Trouver des explorateurs"],
  "Add friend": ["添加好友","新增好友","Añadir amigo","友達追加","친구 추가","Freund hinzufügen","Ajouter un ami"],
  Accept: ["接受","接受","Aceptar","承認","수락","Annehmen","Accepter"],
  Decline: ["拒绝","拒絕","Rechazar","拒否","거절","Ablehnen","Refuser"],
  "Publish post": ["发布帖子","發布貼文","Publicar","投稿する","게시하기","Veröffentlichen","Publier"],
  "Final Challenge": ["最终挑战","最終挑戰","Desafío final","最終チャレンジ","최종 도전","Finale Herausforderung","Défi final"],
};
export function label(key, language) {
  const i = languages.findIndex(([code]) => code === language) - 1;
  return i >= 0 ? teamLabels[key]?.[i] || worldLabels[key]?.[i] || faceLabels[key]?.[i] || words[key]?.[i] || extraLabels[key]?.[i] || catalog[key]?.[i] || descriptions[key]?.[i] || key : key;
}
