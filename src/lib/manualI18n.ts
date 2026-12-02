import type { LangCode } from "./i18n";

export type ManualBlock = { p: string } | { ul: string[] };
export type ManualSection = { heading: string; blocks: ManualBlock[] };
export type ManualContent = {
  back: string;
  title: string;
  subtitle: string;
  version: string;
  sections: ManualSection[];
};

const en: ManualContent = {
  back: "← Back to Player",
  title: "SUNO Playlist Organizer Organizer — User Manual",
  subtitle: "A complete guide to every feature of the app, on desktop and mobile.",
  version: "v1.0",
  sections: [
    {
      heading: "1. Overview",
      blocks: [
        { p: "SUNO Playlist Organizer Organizer lets you collect, organize, and play music tracks hosted on <strong>suno.com</strong>. Paste a SUNO link and the app fetches its title, cover art, and audio so you can build playlists grouped into folders." },
      ],
    },
    {
      heading: "2. Adding Songs",
      blocks: [
        { p: "<strong>Auto-load mode:</strong> Paste one or more SUNO URLs (one per line). The app automatically fetches each track's metadata (title, cover image, audio) and adds it to your current folder." },
        { p: "<strong>Manual mode:</strong> Paste a SUNO URL and provide a custom title. Useful when you want to override SUNO's default name." },
        { p: "Both modes work identically on desktop and on mobile devices." },
        { p: "<strong>Duplicate protection:</strong> If a pasted or dropped SUNO song link is already in the playlist in any folder, the app will not add it again and will show an amber warning banner: \"⚠️ This song is already in your playlist.\"" },
      ],
    },
    {
      heading: "3. Folders",
      blocks: [
        { ul: [
          "<strong>Create folder</strong> — group related songs together.",
          "<strong>Rename / delete</strong> folders at any time.",
          "The folder containing the currently playing song <strong>opens automatically</strong>.",
          "Tapping the player jumps to that song's folder and collapses the others.",
          "On reload, all folders start <strong>collapsed</strong>.",
        ] },
      ],
    },
    {
      heading: "4. The Player",
      blocks: [
        { p: "The player bar shows the current song's cover art and title. Controls:" },
        { ul: [
          "<strong>Previous folder</strong> — jump to the first song of the previous folder.",
          "<strong>Previous song</strong>",
          "<strong>Play / Pause</strong>",
          "<strong>Next song</strong>",
          "<strong>Next folder</strong> — jump to the first song of the next folder.",
          "<strong>Shuffle</strong> — randomize playback order.",
          "<strong>Stop</strong> — halt playback.",
          "<strong>Repeat</strong> — tap to cycle: off (no badge) → <strong>R</strong> repeats the current song endlessly → <strong>1</strong> plays the song once and then stops without continuing to any other song.",
        ] },
      { p: "<strong>Progress bar:</strong> The bar below the controls shows elapsed time and remaining time. Click or drag anywhere on it to jump to that position." },
      { p: "<strong>Volume bar:</strong> Drag the volume slider to adjust loudness. Click the speaker icon to instantly mute (volume to zero); click again to restore the previous level." },
      { p: "Tap the player itself to locate the playing track in the playlist." },
      ],
    },
    {
      heading: "5. Reordering & Editing",
      blocks: [
        { p: "Drag songs to reorder them within or between folders. Each song can be renamed, moved, or removed. The original order is preserved so you can revert to it." },
      ],
    },
    {
      heading: "6. Save & Load Playlists",
      blocks: [
        { p: "<strong>Save Playlist</strong> exports your entire library — folders <em>and</em> the full song data (id, URL, audio URL, title, cover image, folder assignment) — as a JSON file you can back up or share." },
        { p: "<strong>Load Playlist</strong> restores it exactly as saved, including titles and cover art. Missing fields in older files are auto-refetched from SUNO." },
      ],
    },
    {
      heading: "7. Cover Art",
      blocks: [
        { p: "Every song displays its SUNO poster both in the playlist and in the player bar, on desktop and mobile. Cached older entries are backfilled automatically when the page loads." },
      ],
    },
    {
      heading: "8. Appearance & Language",
      blocks: [
        { ul: [
          "<strong>Theme toggle</strong> — switch between light and dark modes.",
          "<strong>Language selector</strong> — multilingual UI with RTL support for applicable languages.",
          "<strong>Color scheme selector</strong> — choose from six palettes (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) that tint the interface in both dark and light modes. Your choice is saved in the browser and inside playlist exports.",
        ] },
      ],
    },
    {
      heading: "9. Mobile Web App",
      blocks: [
        { p: "The app is fully responsive. Add songs (Auto-load and Manual), build folders, play, shuffle, save, and load playlists from any phone browser — same features as desktop." },
      ],
    },
    {
      heading: "10. About & Disclaimer",
      blocks: [
        { p: "SUNO Playlist Organizer Organizer is an independent web app for organizing personal SUNO links. It does not host audio; playback streams directly from SUNO. All trademarks belong to their respective owners." },
      ],
    },
  ],
};

const es: ManualContent = {
  back: "← Volver al reproductor",
  title: "Reproductor de listas SUNO — Manual de usuario",
  subtitle: "Guía completa de todas las funciones, en escritorio y móvil.",
  version: "v1.0",
  sections: [
    { heading: "1. Visión general", blocks: [
      { p: "El Reproductor de listas SUNO te permite recopilar, organizar y reproducir pistas alojadas en <strong>suno.com</strong>. Pega un enlace de SUNO y la app obtiene el título, la portada y el audio para crear listas agrupadas en carpetas." },
    ]},
    { heading: "2. Añadir canciones", blocks: [
      { p: "<strong>Modo auto-carga:</strong> Pega una o varias URLs de SUNO (una por línea). La app obtiene los metadatos de cada pista (título, portada, audio) y la añade a la carpeta actual." },
      { p: "<strong>Modo manual:</strong> Pega una URL de SUNO y proporciona un título personalizado. Útil para sustituir el nombre por defecto de SUNO." },
      { p: "Ambos modos funcionan igual en escritorio y móvil." },
      { p: "<strong>Protección contra duplicados:</strong> Si un enlace de canción SUNO pegado o arrastrado ya está en la playlist en cualquier carpeta, la app no lo añadirá de nuevo y mostrará una advertencia ámbar: \"⚠️ Esta canción ya está en tu playlist.\"" },
    ]},
    { heading: "3. Carpetas", blocks: [
      { ul: [
        "<strong>Crear carpeta</strong> — agrupa canciones relacionadas.",
        "<strong>Renombrar / eliminar</strong> carpetas en cualquier momento.",
        "La carpeta que contiene la canción en reproducción <strong>se abre automáticamente</strong>.",
        "Al pulsar el reproductor saltas a la carpeta de esa canción y las demás se colapsan.",
        "Al recargar, todas las carpetas se inician <strong>colapsadas</strong>.",
      ]},
    ]},
    { heading: "4. El reproductor", blocks: [
      { p: "La barra muestra la portada y el título. Controles:" },
      { ul: [
        "<strong>Carpeta anterior</strong> — salta a la primera canción de la carpeta previa.",
        "<strong>Canción anterior</strong>",
        "<strong>Reproducir / Pausa</strong>",
        "<strong>Siguiente canción</strong>",
        "<strong>Carpeta siguiente</strong> — salta a la primera canción de la siguiente carpeta.",
        "<strong>Aleatorio</strong> — orden de reproducción al azar.",
        "<strong>Detener</strong> — para la reproducción.",
        "<strong>Repetir</strong> — pulsa para alternar: apagado (sin insignia) → <strong>R</strong> repite la canción actual sin fin → <strong>1</strong> reproduce la canción una vez y luego se detiene sin pasar a otra.",
      ]},
      { p: "<strong>Barra de progreso:</strong> La barra bajo los controles muestra el tiempo transcurrido y el restante. Haz clic o arrastra para saltar a esa posición." },
      { p: "<strong>Barra de volumen:</strong> Arrastra el control para ajustar el volumen. Toca el icono del altavoz para silenciar (volumen a cero); vuelve a tocar para restaurar el nivel anterior." },
      { p: "Pulsa el reproductor para localizar la pista en la lista." },
    ]},
    { heading: "5. Reordenar y editar", blocks: [
      { p: "Arrastra canciones para reordenarlas dentro o entre carpetas. Cada canción se puede renombrar, mover o eliminar. El orden original se conserva para poder restaurarlo." },
    ]},
    { heading: "6. Guardar y cargar listas", blocks: [
      { p: "<strong>Guardar lista</strong> exporta toda tu biblioteca — carpetas <em>y</em> los datos completos de cada canción — como un archivo JSON que puedes respaldar o compartir." },
      { p: "<strong>Cargar lista</strong> la restaura tal cual, con títulos y portadas. Los campos faltantes en archivos antiguos se vuelven a obtener de SUNO." },
    ]},
    { heading: "7. Portadas", blocks: [
      { p: "Cada canción muestra su portada de SUNO tanto en la lista como en el reproductor, en escritorio y móvil. Las entradas antiguas en caché se completan automáticamente al cargar la página." },
    ]},
    { heading: "8. Apariencia e idioma", blocks: [
      { ul: [
        "<strong>Cambio de tema</strong> — alterna entre modo claro y oscuro.",
        "<strong>Selector de idioma</strong> — interfaz multilingüe con soporte RTL.",
        "<strong>Selector de esquema de color</strong> — elige entre seis paletas (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) que teñen la interfaz en modo oscuro y claro. Tu elección se guarda en el navegador y en las exportaciones de playlists.",
      ]},
    ]},
    { heading: "9. App web móvil", blocks: [
      { p: "La app es totalmente responsiva. Añade canciones, crea carpetas, reproduce, mezcla, guarda y carga listas desde cualquier navegador móvil — las mismas funciones que en escritorio." },
    ]},
    { heading: "10. Acerca de y aviso legal", blocks: [
      { p: "El Reproductor de listas SUNO es una app web independiente para organizar enlaces personales de SUNO. No aloja audio; la reproducción se transmite desde SUNO. Las marcas pertenecen a sus respectivos propietarios." },
    ]},
  ],
};

const pt: ManualContent = {
  back: "← Voltar ao reprodutor",
  title: "Reprodutor de listas SUNO — Manual do utilizador",
  subtitle: "Guia completo de todas as funcionalidades, no computador e telemóvel.",
  version: "v1.0",
  sections: [
    { heading: "1. Visão geral", blocks: [
      { p: "O Reprodutor de listas SUNO permite reunir, organizar e tocar faixas hospedadas em <strong>suno.com</strong>. Cole um link do SUNO e a app obtém o título, capa e áudio para criar listas agrupadas em pastas." },
    ]},
    { heading: "2. Adicionar músicas", blocks: [
      { p: "<strong>Modo auto-carregar:</strong> Cole uma ou mais URLs do SUNO (uma por linha). A app obtém os metadados de cada faixa (título, capa, áudio) e adiciona à pasta atual." },
      { p: "<strong>Modo manual:</strong> Cole uma URL do SUNO e forneça um título personalizado. Útil para substituir o nome padrão do SUNO." },
      { p: "Ambos os modos funcionam de forma idêntica em desktop e mobile." },
      { p: "<strong>Proteção contra duplicados:</strong> Se um link de música SUNO colado ou arrastado já estiver na playlist em qualquer pasta, a app não o adicionará novamente e mostrará um aviso âmbar: \"⚠️ Esta música já está na tua playlist.\"" },
    ]},
    { heading: "3. Pastas", blocks: [
      { ul: [
        "<strong>Criar pasta</strong> — agrupa músicas relacionadas.",
        "<strong>Renomear / eliminar</strong> pastas a qualquer momento.",
        "A pasta com a música a tocar <strong>abre-se automaticamente</strong>.",
        "Tocar no reprodutor salta para a pasta dessa música e recolhe as outras.",
        "Ao recarregar, todas as pastas começam <strong>recolhidas</strong>.",
      ]},
    ]},
    { heading: "4. O reprodutor", blocks: [
      { p: "A barra mostra a capa e o título. Controlos:" },
      { ul: [
        "<strong>Pasta anterior</strong> — salta para a primeira música da pasta anterior.",
        "<strong>Música anterior</strong>",
        "<strong>Tocar / Pausar</strong>",
        "<strong>Próxima música</strong>",
        "<strong>Próxima pasta</strong> — salta para a primeira música da próxima pasta.",
        "<strong>Aleatório</strong> — ordem aleatória de reprodução.",
        "<strong>Parar</strong> — interrompe a reprodução.",
        "<strong>Repetir</strong> — toque para alternar: desligado (sem distintivo) → <strong>R</strong> repete a música atual indefinidamente → <strong>1</strong> toca a música uma vez e para, sem seguir para outra.",
      ]},
      { p: "<strong>Barra de progresso:</strong> A barra abaixo dos controlos mostra o tempo decorrido e o restante. Clique ou arraste para saltar para essa posição." },
      { p: "<strong>Barra de volume:</strong> Arraste o controlo para ajustar o volume. Toque no ícone do altifalante para silenciar (volume a zero); toque novamente para restaurar o nível anterior." },
      { p: "Toque no reprodutor para localizar a faixa na lista." },
    ]},
    { heading: "5. Reordenar e editar", blocks: [
      { p: "Arraste músicas para reordená-las dentro ou entre pastas. Cada música pode ser renomeada, movida ou removida. A ordem original é preservada para poder ser restaurada." },
    ]},
    { heading: "6. Guardar e carregar listas", blocks: [
      { p: "<strong>Guardar lista</strong> exporta toda a biblioteca — pastas <em>e</em> dados completos das músicas — como um ficheiro JSON para backup ou partilha." },
      { p: "<strong>Carregar lista</strong> restaura tudo, incluindo títulos e capas. Campos em falta em ficheiros antigos são obtidos novamente do SUNO." },
    ]},
    { heading: "7. Capas", blocks: [
      { p: "Cada música exibe a capa SUNO tanto na lista como na barra do reprodutor, em desktop e mobile. Entradas antigas em cache são preenchidas automaticamente ao carregar a página." },
    ]},
    { heading: "8. Aparência e idioma", blocks: [
      { ul: [
        "<strong>Alternar tema</strong> — modo claro ou escuro.",
        "<strong>Seletor de idioma</strong> — interface multilingue com suporte RTL.",
        "<strong>Seletor de esquema de cor</strong> — escolhe entre seis paletas (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) que colorizam a interface em modo escuro e claro. A escolha é guardada no navegador e nas exportações de playlists.",
      ]},
    ]},
    { heading: "9. App web mobile", blocks: [
      { p: "A app é totalmente responsiva. Adicione músicas, crie pastas, reproduza, embaralhe, guarde e carregue listas em qualquer browser móvel — as mesmas funcionalidades do desktop." },
    ]},
    { heading: "10. Sobre e aviso", blocks: [
      { p: "O Reprodutor de listas SUNO é uma app web independente para organizar links pessoais do SUNO. Não hospeda áudio; a reprodução é transmitida diretamente do SUNO. Marcas registadas pertencem aos respetivos proprietários." },
    ]},
  ],
};

const it: ManualContent = {
  back: "← Torna al player",
  title: "SUNO Playlist Organizer Organizer — Manuale utente",
  subtitle: "Guida completa a tutte le funzioni, su desktop e mobile.",
  version: "v1.0",
  sections: [
    { heading: "1. Panoramica", blocks: [
      { p: "SUNO Playlist Organizer Organizer ti permette di raccogliere, organizzare e ascoltare brani ospitati su <strong>suno.com</strong>. Incolla un link SUNO e l'app recupera titolo, copertina e audio per creare playlist raggruppate in cartelle." },
    ]},
    { heading: "2. Aggiungere brani", blocks: [
      { p: "<strong>Modalità auto-caricamento:</strong> Incolla uno o più URL SUNO (uno per riga). L'app recupera automaticamente i metadati di ogni brano e lo aggiunge alla cartella corrente." },
      { p: "<strong>Modalità manuale:</strong> Incolla un URL SUNO e fornisci un titolo personalizzato. Utile per sovrascrivere il nome predefinito di SUNO." },
      { p: "Entrambe le modalità funzionano allo stesso modo su desktop e mobile." },
      { p: "<strong>Protezione dai duplicati:</strong> Se un link di una canzone SUNO incollato o trascinato è già nella playlist in qualsiasi cartella, l'app non lo aggiungerà di nuovo e mostrerà un avviso ambra: \"⚠️ Questo brano è già nella tua playlist.\"" },
    ]},
    { heading: "3. Cartelle", blocks: [
      { ul: [
        "<strong>Crea cartella</strong> — raggruppa brani correlati.",
        "<strong>Rinomina / elimina</strong> cartelle in qualsiasi momento.",
        "La cartella del brano in riproduzione <strong>si apre automaticamente</strong>.",
        "Toccando il player si salta alla cartella di quel brano e le altre si chiudono.",
        "Al ricaricamento, tutte le cartelle iniziano <strong>chiuse</strong>.",
      ]},
    ]},
    { heading: "4. Il player", blocks: [
      { p: "La barra mostra copertina e titolo. Comandi:" },
      { ul: [
        "<strong>Cartella precedente</strong> — vai al primo brano della cartella precedente.",
        "<strong>Brano precedente</strong>",
        "<strong>Play / Pausa</strong>",
        "<strong>Brano successivo</strong>",
        "<strong>Cartella successiva</strong> — vai al primo brano della cartella successiva.",
        "<strong>Casuale</strong> — riproduzione in ordine casuale.",
        "<strong>Stop</strong> — ferma la riproduzione.",
        "<strong>Ripeti</strong> — tocca per alternare: spento (nessun badge) → <strong>R</strong> ripete all'infinito il brano corrente → <strong>1</strong> riproduce il brano una volta e poi si ferma senza passare ad altri.",
      ]},
      { p: "<strong>Barra di avanzamento:</strong> La barra sotto i controlli mostra il tempo trascorso e quello rimanente. Clicca o trascina per saltare a quella posizione." },
      { p: "<strong>Barra del volume:</strong> Trascina il cursore per regolare l'audio. Tocca l'icona dell'altoparlante per silenziare (volume a zero); tocca di nuovo per ripristinare il livello precedente." },
      { p: "Tocca il player per localizzare il brano nella playlist." },
    ]},
    { heading: "5. Riordina e modifica", blocks: [
      { p: "Trascina i brani per riordinarli nelle cartelle. Ogni brano può essere rinominato, spostato o rimosso. L'ordine originale è preservato per il ripristino." },
    ]},
    { heading: "6. Salva e carica playlist", blocks: [
      { p: "<strong>Salva playlist</strong> esporta l'intera libreria — cartelle <em>e</em> dati completi dei brani — come file JSON per backup o condivisione." },
      { p: "<strong>Carica playlist</strong> ripristina tutto come salvato. Campi mancanti in file vecchi vengono recuperati di nuovo da SUNO." },
    ]},
    { heading: "7. Copertine", blocks: [
      { p: "Ogni brano mostra la copertina SUNO sia nella playlist sia nella barra del player, su desktop e mobile. Le voci in cache vengono completate automaticamente al caricamento." },
    ]},
    { heading: "8. Aspetto e lingua", blocks: [
      { ul: [
        "<strong>Tema</strong> — alterna tra chiaro e scuro.",
        "<strong>Selettore lingua</strong> — interfaccia multilingue con supporto RTL.",
        "<strong>Selettore schema colore</strong> — scegli tra sei palette (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) che tingono l'interfaccia in modalità scura e chiara. La scelta viene salvata nel browser e nelle esportazioni delle playlist.",
      ]},
    ]},
    { heading: "9. App web mobile", blocks: [
      { p: "L'app è completamente responsive. Aggiungi brani, crea cartelle, riproduci, mescola, salva e carica playlist da qualsiasi browser mobile — stesse funzioni del desktop." },
    ]},
    { heading: "10. Informazioni e avvertenze", blocks: [
      { p: "SUNO Playlist Organizer Organizer è un'app web indipendente per organizzare link SUNO personali. Non ospita audio; la riproduzione avviene direttamente da SUNO. I marchi appartengono ai rispettivi proprietari." },
    ]},
  ],
};

const de: ManualContent = {
  back: "← Zurück zum Player",
  title: "SUNO Playlist Organizer Organizer — Benutzerhandbuch",
  subtitle: "Vollständige Anleitung zu allen Funktionen auf Desktop und Mobil.",
  version: "v1.0",
  sections: [
    { heading: "1. Überblick", blocks: [
      { p: "Mit dem SUNO Playlist Organizer Organizer kannst du Tracks von <strong>suno.com</strong> sammeln, organisieren und abspielen. Füge einen SUNO-Link ein und die App lädt Titel, Cover und Audio, sodass du in Ordnern gruppierte Playlists erstellst." },
    ]},
    { heading: "2. Songs hinzufügen", blocks: [
      { p: "<strong>Auto-Lade-Modus:</strong> Füge eine oder mehrere SUNO-URLs ein (eine pro Zeile). Die App lädt automatisch die Metadaten und fügt jeden Track zur aktuellen Ordner hinzu." },
      { p: "<strong>Manueller Modus:</strong> Füge eine SUNO-URL ein und gib einen eigenen Titel an. Nützlich, um den Standardnamen zu überschreiben." },
      { p: "Beide Modi funktionieren auf Desktop und Mobil identisch." },
      { p: "<strong>Dublettenschutz:</strong> Wenn ein eingefügter oder abgelegter SUNO-Songlink bereits in der Playlist in einem beliebigen Ordner vorhanden ist, fügt die App ihn nicht erneut hinzu und zeigt eine bernsteinfarbene Warnung an: \"⚠️ Dieser Song ist bereits in deiner Playlist.\"" },
    ]},
    { heading: "3. Ordner", blocks: [
      { ul: [
        "<strong>Ordner erstellen</strong> — Songs gruppieren.",
        "<strong>Umbenennen / löschen</strong> jederzeit möglich.",
        "Der Ordner des aktuell laufenden Songs <strong>öffnet sich automatisch</strong>.",
        "Tippen auf den Player springt zum Ordner dieses Songs und schließt die anderen.",
        "Beim Neuladen sind alle Ordner <strong>geschlossen</strong>.",
      ]},
    ]},
    { heading: "4. Der Player", blocks: [
      { p: "Die Player-Leiste zeigt Cover und Titel. Steuerung:" },
      { ul: [
        "<strong>Vorheriger Ordner</strong> — zum ersten Song des vorherigen Ordners.",
        "<strong>Vorheriger Song</strong>",
        "<strong>Play / Pause</strong>",
        "<strong>Nächster Song</strong>",
        "<strong>Nächster Ordner</strong> — zum ersten Song des nächsten Ordners.",
        "<strong>Zufall</strong> — zufällige Reihenfolge.",
        "<strong>Stopp</strong> — Wiedergabe beenden.",
        "<strong>Wiederholen</strong> — tippen zum Umschalten: aus (kein Badge) → <strong>R</strong> wiederholt den aktuellen Titel endlos → <strong>1</strong> spielt den Titel einmal und stoppt danach, ohne weitere Titel abzuspielen.",
      ]},
      { p: "<strong>Fortschrittsbalken:</strong> Die Leiste unter den Steuerungen zeigt verstrichene und verbleibende Zeit. Klicken oder ziehen, um zu dieser Position zu springen." },
      { p: "<strong>Lautstärkeregler:</strong> Ziehen, um die Lautstärke anzupassen. Klicke das Lautsprechersymbol, um stummzuschalten (Lautstärke auf Null); erneut klicken, um den vorherigen Pegel wiederherzustellen." },
      { p: "Tippe auf den Player, um den Track in der Playlist zu finden." },
    ]},
    { heading: "5. Sortieren & Bearbeiten", blocks: [
      { p: "Ziehe Songs, um sie innerhalb oder zwischen Ordnern neu anzuordnen. Jeder Song kann umbenannt, verschoben oder entfernt werden. Die Originalreihenfolge bleibt erhalten." },
    ]},
    { heading: "6. Playlists speichern & laden", blocks: [
      { p: "<strong>Playlist speichern</strong> exportiert deine gesamte Bibliothek — Ordner <em>und</em> alle Songdaten — als JSON-Datei zum Sichern oder Teilen." },
      { p: "<strong>Playlist laden</strong> stellt alles wieder her, inklusive Titel und Cover. Fehlende Felder in älteren Dateien werden automatisch von SUNO nachgeladen." },
    ]},
    { heading: "7. Cover", blocks: [
      { p: "Jeder Song zeigt sein SUNO-Cover sowohl in der Playlist als auch in der Player-Leiste, auf Desktop und Mobil. Ältere Cache-Einträge werden beim Laden automatisch ergänzt." },
    ]},
    { heading: "8. Darstellung & Sprache", blocks: [
      { ul: [
        "<strong>Theme-Umschalter</strong> — heller oder dunkler Modus.",
        "<strong>Sprachauswahl</strong> — mehrsprachige UI mit RTL-Unterstützung.",
        "<strong>Farbschema-Auswahl</strong> — wähle aus sechs Paletten (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose), die die Oberfläche im dunklen und hellen Modus einfärben. Die Wahl wird im Browser und in Playlist-Exporten gespeichert.",
      ]},
    ]},
    { heading: "9. Mobile Web-App", blocks: [
      { p: "Die App ist voll responsiv. Songs hinzufügen, Ordner erstellen, abspielen, mischen, speichern und laden — vom Smartphone-Browser mit denselben Funktionen wie auf dem Desktop." },
    ]},
    { heading: "10. Über & Haftungsausschluss", blocks: [
      { p: "Der SUNO Playlist Organizer Organizer ist eine unabhängige Web-App zum Organisieren persönlicher SUNO-Links. Audio wird nicht gehostet; die Wiedergabe streamt direkt von SUNO. Alle Marken gehören ihren jeweiligen Inhabern." },
    ]},
  ],
};

const fr: ManualContent = {
  back: "← Retour au lecteur",
  title: "Lecteur de playlist SUNO — Manuel utilisateur",
  subtitle: "Guide complet de toutes les fonctionnalités, sur ordinateur et mobile.",
  version: "v1.0",
  sections: [
    { heading: "1. Présentation", blocks: [
      { p: "Le Lecteur de playlist SUNO vous permet de collecter, organiser et écouter des morceaux hébergés sur <strong>suno.com</strong>. Collez un lien SUNO et l'application récupère titre, pochette et audio pour créer des playlists groupées en dossiers." },
    ]},
    { heading: "2. Ajouter des morceaux", blocks: [
      { p: "<strong>Mode auto-chargement :</strong> Collez une ou plusieurs URLs SUNO (une par ligne). L'application récupère automatiquement les métadonnées et ajoute chaque morceau au dossier courant." },
      { p: "<strong>Mode manuel :</strong> Collez une URL SUNO et fournissez un titre personnalisé. Utile pour remplacer le nom par défaut." },
      { p: "Les deux modes fonctionnent à l'identique sur ordinateur et mobile." },
      { p: "<strong>Protection contre les doublons :</strong> Si un lien de morceau SUNO collé ou déposé est déjà dans la playlist dans n'importe quel dossier, l'application ne l'ajoutera pas à nouveau et affichera un avertissement ambré : \"⚠️ Ce morceau est déjà dans votre playlist.\"" },
    ]},
    { heading: "3. Dossiers", blocks: [
      { ul: [
        "<strong>Créer un dossier</strong> — regrouper des morceaux.",
        "<strong>Renommer / supprimer</strong> à tout moment.",
        "Le dossier contenant le morceau en cours <strong>s'ouvre automatiquement</strong>.",
        "Toucher le lecteur saute au dossier de ce morceau et replie les autres.",
        "Au rechargement, tous les dossiers sont <strong>repliés</strong>.",
      ]},
    ]},
    { heading: "4. Le lecteur", blocks: [
      { p: "La barre affiche pochette et titre. Commandes :" },
      { ul: [
        "<strong>Dossier précédent</strong> — premier morceau du dossier précédent.",
        "<strong>Morceau précédent</strong>",
        "<strong>Lecture / Pause</strong>",
        "<strong>Morceau suivant</strong>",
        "<strong>Dossier suivant</strong> — premier morceau du dossier suivant.",
        "<strong>Aléatoire</strong> — ordre de lecture aléatoire.",
        "<strong>Stop</strong> — arrêter la lecture.",
        "<strong>Répéter</strong> — appuyez pour alterner : désactivé (aucun badge) → <strong>R</strong> répète le morceau en boucle → <strong>1</strong> lit le morceau une fois puis s'arrête sans enchaîner.",
      ]},
      { p: "<strong>Barre de progression :</strong> La barre sous les commandes affiche le temps écoulé et restant. Cliquez ou glissez pour sauter à cette position." },
      { p: "<strong>Barre de volume :</strong> Glissez le curseur pour régler le volume. Touchez l'icône du haut-parleur pour couper le son (volume à zéro) ; touchez à nouveau pour restaurer le niveau précédent." },
      { p: "Touchez le lecteur pour repérer le morceau dans la playlist." },
    ]},
    { heading: "5. Réorganiser et modifier", blocks: [
      { p: "Faites glisser les morceaux pour les réorganiser dans ou entre les dossiers. Chacun peut être renommé, déplacé ou supprimé. L'ordre d'origine est conservé." },
    ]},
    { heading: "6. Sauvegarder et charger les playlists", blocks: [
      { p: "<strong>Enregistrer la playlist</strong> exporte toute la bibliothèque — dossiers <em>et</em> données complètes — en fichier JSON pour sauvegarde ou partage." },
      { p: "<strong>Charger la playlist</strong> restaure tout tel quel, titres et pochettes inclus. Les champs manquants des anciens fichiers sont récupérés à nouveau depuis SUNO." },
    ]},
    { heading: "7. Pochettes", blocks: [
      { p: "Chaque morceau affiche sa pochette SUNO dans la playlist et dans la barre du lecteur, sur ordinateur et mobile. Les anciennes entrées en cache sont complétées automatiquement au chargement." },
    ]},
    { heading: "8. Apparence et langue", blocks: [
      { ul: [
        "<strong>Thème</strong> — clair ou sombre.",
        "<strong>Sélecteur de langue</strong> — interface multilingue avec support RTL.",
        "<strong>Sélecteur de schéma de couleurs</strong> — choisissez parmi six palettes (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) qui teintent l'interface en mode sombre et clair. Votre choix est enregistré dans le navigateur et dans les exports de playlists.",
      ]},
    ]},
    { heading: "9. Application web mobile", blocks: [
      { p: "L'application est entièrement responsive. Ajoutez des morceaux, créez des dossiers, lisez, mélangez, sauvegardez et chargez des playlists depuis n'importe quel navigateur mobile." },
    ]},
    { heading: "10. À propos et avertissement", blocks: [
      { p: "Le Lecteur de playlist SUNO est une application web indépendante pour organiser vos liens SUNO. Il n'héberge pas l'audio ; la lecture est diffusée directement depuis SUNO. Les marques appartiennent à leurs propriétaires respectifs." },
    ]},
  ],
};

const zh: ManualContent = {
  back: "← 返回播放器",
  title: "SUNO 播放列表播放器 — 用户手册",
  subtitle: "桌面和移动端所有功能的完整指南。",
  version: "v1.0",
  sections: [
    { heading: "1. 概览", blocks: [
      { p: "SUNO 播放列表播放器让你收集、整理并播放 <strong>suno.com</strong> 上的音乐。粘贴 SUNO 链接，应用会自动获取标题、封面和音频，以便你将播放列表按文件夹分组。" },
    ]},
    { heading: "2. 添加歌曲", blocks: [
      { p: "<strong>自动加载模式：</strong> 粘贴一个或多个 SUNO 链接（每行一个）。应用会自动获取每首曲目的元数据并加入当前文件夹。" },
      { p: "<strong>手动模式：</strong> 粘贴 SUNO 链接并提供自定义标题，便于覆盖默认名称。" },
      { p: "两种模式在桌面和移动端的表现一致。" },
      { p: "<strong>重复保护：</strong> 如果粘贴或拖入的 SUNO 歌曲链接已存在于任意文件夹的播放列表中，应用不会再次添加，并会显示琥珀色警告条：\"⚠️ 这首歌已在你的播放列表中。\"" },
    ]},
    { heading: "3. 文件夹", blocks: [
      { ul: [
        "<strong>创建文件夹</strong> — 把相关歌曲分组。",
        "<strong>重命名 / 删除</strong> 文件夹随时进行。",
        "正在播放的歌曲所在文件夹会<strong>自动展开</strong>。",
        "点击播放器跳转到该歌曲的文件夹并折叠其他文件夹。",
        "刷新页面后，所有文件夹默认<strong>折叠</strong>。",
      ]},
    ]},
    { heading: "4. 播放器", blocks: [
      { p: "播放栏显示封面和标题。控件：" },
      { ul: [
        "<strong>上一文件夹</strong> — 跳到上一个文件夹的第一首。",
        "<strong>上一首</strong>",
        "<strong>播放 / 暂停</strong>",
        "<strong>下一首</strong>",
        "<strong>下一文件夹</strong> — 跳到下一个文件夹的第一首。",
        "<strong>随机播放</strong>",
        "<strong>停止</strong>",
        "<strong>重复</strong> — 点击切换：关闭（无标记） → <strong>R</strong> 无限重复当前歌曲 → <strong>1</strong> 只播放一次，播完即停止，不再播放其他歌曲。",
      ]},
      { p: "<strong>进度条：</strong>控制栏下方的进度条显示已播放时间和剩余时间。点击或拖动可跳转到对应位置。" },
      { p: "<strong>音量条：</strong>拖动音量滑块调节音量。点击扬声器图标可立即静音（音量归零）；再次点击恢复之前的音量。" },
      { p: "点击播放器即可在列表中定位当前曲目。" },
    ]},
    { heading: "5. 重新排序与编辑", blocks: [
      { p: "拖动歌曲在文件夹内或跨文件夹排序。每首歌可以重命名、移动或删除，原始顺序会被保留以便恢复。" },
    ]},
    { heading: "6. 保存和加载播放列表", blocks: [
      { p: "<strong>保存播放列表</strong> 将整个库（文件夹和完整歌曲数据）导出为 JSON 文件用于备份或分享。" },
      { p: "<strong>加载播放列表</strong> 完整还原，包括标题和封面。旧文件中缺失的字段会自动从 SUNO 重新获取。" },
    ]},
    { heading: "7. 封面", blocks: [
      { p: "每首歌会在播放列表和播放栏中显示其 SUNO 封面，桌面和移动端均如此。旧缓存条目会在页面加载时自动补全。" },
    ]},
    { heading: "8. 外观与语言", blocks: [
      { ul: [
        "<strong>主题切换</strong> — 在浅色和深色模式之间切换。",
        "<strong>语言选择器</strong> — 多语言界面，支持 RTL。",
        "<strong>配色方案选择器</strong> — 从六种调色板中选择（Emerald、Ocean、Sunset、Lavender、Noir Gold、Rose），为深色和浅色模式下的界面着色。你的选择会保存在浏览器和播放列表导出文件中。",
      ]},
    ]},
    { heading: "9. 移动 Web 应用", blocks: [
      { p: "应用完全响应式。可在任何手机浏览器中添加歌曲、创建文件夹、播放、随机、保存和加载播放列表 — 与桌面端功能相同。" },
    ]},
    { heading: "10. 关于与免责声明", blocks: [
      { p: "SUNO 播放列表播放器是一个独立的 Web 应用，用于整理个人 SUNO 链接。它不托管音频；播放直接来自 SUNO。所有商标归各自所有者所有。" },
    ]},
  ],
};

const yue: ManualContent = {
  back: "← 返返播放器",
  title: "SUNO 播放清單播放器 — 用戶手冊",
  subtitle: "電腦同手機所有功能嘅完整指南。",
  version: "v1.0",
  sections: [
    { heading: "1. 概覽", blocks: [
      { p: "SUNO 播放清單播放器俾你收集、整理同播放 <strong>suno.com</strong> 上嘅音樂。貼個 SUNO 連結，App 就會自動攞返標題、封面同音檔，等你可以將播放清單分組入唔同資料夾。" },
    ]},
    { heading: "2. 加入歌曲", blocks: [
      { p: "<strong>自動載入模式：</strong> 貼一個或多個 SUNO 網址（每行一個）。App 會自動攞每首歌嘅資料加入而家嘅資料夾。" },
      { p: "<strong>手動模式：</strong> 貼 SUNO 網址再自訂標題，可以覆蓋 SUNO 預設名。" },
      { p: "兩種模式喺電腦同手機嘅運作完全一樣。" },
      { p: "<strong>重複保護：</strong> 如果貼上或者拖入嘅 SUNO 歌曲連結已經喺任何資料夾嘅播放清單度，App 唔會再新增，並會顯示琥珀色警告：\"⚠️ 呢首歌已經喺你嘅播放清單度。\"" },
    ]},
    { heading: "3. 資料夾", blocks: [
      { ul: [
        "<strong>新增資料夾</strong> — 將相關歌曲分組。",
        "<strong>改名 / 刪除</strong> 資料夾隨時可以做。",
        "播緊歌嘅資料夾會<strong>自動打開</strong>。",
        "撳播放器就會跳去嗰首歌嘅資料夾，其他自動收埋。",
        "重新載入後，所有資料夾預設<strong>收埋</strong>。",
      ]},
    ]},
    { heading: "4. 播放器", blocks: [
      { p: "播放欄會顯示封面同標題。控制鍵：" },
      { ul: [
        "<strong>上一個資料夾</strong> — 跳去上一個資料夾第一首。",
        "<strong>上一首</strong>",
        "<strong>播放 / 暫停</strong>",
        "<strong>下一首</strong>",
        "<strong>下一個資料夾</strong> — 跳去下一個資料夾第一首。",
        "<strong>隨機播放</strong>",
        "<strong>停止</strong>",
        "<strong>重複</strong> — 撳一下切換：閂咗（冇標記） → <strong>R</strong> 不停重複播緊嗰首歌 → <strong>1</strong> 播一次之後就停，唔會再播下一首。",
      ]},
      { p: "<strong>進度條：</strong>控制列下面嘅進度條會顯示已播時間同剩餘時間。撳或者拖就可以跳去嗰個位置。" },
      { p: "<strong>音量條：</strong>拖音量掣調校聲量。撳喇叭圖示可以即刻靜音（音量變零）；再撳一次恢復之前嘅聲量。" },
      { p: "撳播放器就可以喺清單中搵到而家播緊嗰首。" },
    ]},
    { heading: "5. 重新排序同編輯", blocks: [
      { p: "拖動歌曲喺資料夾內或者跨資料夾重新排。每首歌都可以改名、移動或者移除，原始次序會保留以便還原。" },
    ]},
    { heading: "6. 儲存同載入播放清單", blocks: [
      { p: "<strong>儲存播放清單</strong> 會將成個資料庫（資料夾同所有歌曲資料）匯出做 JSON 檔，方便備份或分享。" },
      { p: "<strong>載入播放清單</strong> 會完整還原，包括標題同封面。舊檔欠咗嘅欄位會自動再向 SUNO 攞返。" },
    ]},
    { heading: "7. 封面", blocks: [
      { p: "每首歌都會喺播放清單同播放欄顯示 SUNO 封面，電腦同手機都係。舊嘅快取項目會喺頁面載入時自動補返。" },
    ]},
    { heading: "8. 外觀同語言", blocks: [
      { ul: [
        "<strong>主題切換</strong> — 淺色或深色模式。",
        "<strong>語言選擇</strong> — 多語言介面，支援 RTL。",
        "<strong>配色方案選擇器</strong> — 喺六款調色板度揀（Emerald、Ocean、Sunset、Lavender、Noir Gold、Rose），為深色同淺色模式下嘅界面着色。你嘅選擇會儲存喺瀏覽器同播放清單匯出檔案度。",
      ]},
    ]},
    { heading: "9. 手機 Web App", blocks: [
      { p: "App 完全響應式。喺任何手機瀏覽器都可以加歌、整資料夾、播放、隨機、儲存同載入播放清單 — 同電腦版功能一樣。" },
    ]},
    { heading: "10. 關於同免責聲明", blocks: [
      { p: "SUNO 播放清單播放器係一個獨立 Web App，用嚟整理個人 SUNO 連結。佢唔會寄存音檔，播放直接由 SUNO 串流。所有商標歸各自擁有者所有。" },
    ]},
  ],
};

const ja: ManualContent = {
  back: "← プレイヤーに戻る",
  title: "SUNO プレイリストプレイヤー — ユーザーマニュアル",
  subtitle: "デスクトップとモバイルのすべての機能を網羅したガイド。",
  version: "v1.0",
  sections: [
    { heading: "1. 概要", blocks: [
      { p: "SUNO プレイリストプレイヤーは、<strong>suno.com</strong> 上の楽曲を集めて整理し、再生できるアプリです。SUNO のリンクを貼るとタイトル、ジャケット、音源を取得し、フォルダーで分類されたプレイリストを作れます。" },
    ]},
    { heading: "2. 曲を追加する", blocks: [
      { p: "<strong>自動読み込みモード：</strong> SUNO の URL を1つ以上（1行に1つ）貼り付けます。各曲のメタデータが自動取得され、現在のフォルダーに追加されます。" },
      { p: "<strong>手動モード：</strong> SUNO の URL とカスタムタイトルを入力します。SUNO の既定名を上書きしたいときに便利です。" },
      { p: "どちらのモードもデスクトップとモバイルで同じ動作です。" },
      { p: "<strong>重複防止：</strong> 貼り付けまたはドロップした SUNO の曲リンクが、どのフォルダーのプレイリストにも既に存在する場合、アプリは再追加せず、アンバー色の警告バーを表示します：\"⚠️ この曲は既にプレイリストに追加されています。\"" },
    ]},
    { heading: "3. フォルダー", blocks: [
      { ul: [
        "<strong>フォルダー作成</strong> — 関連する曲をまとめる。",
        "<strong>名前変更 / 削除</strong> はいつでも可能。",
        "再生中の曲を含むフォルダーは<strong>自動的に開きます</strong>。",
        "プレイヤーをタップするとその曲のフォルダーへジャンプし、他は折りたたまれます。",
        "再読み込み後、すべてのフォルダーは<strong>折りたたまれた</strong>状態で開きます。",
      ]},
    ]},
    { heading: "4. プレイヤー", blocks: [
      { p: "プレイヤーバーにはジャケットとタイトルが表示されます。コントロール：" },
      { ul: [
        "<strong>前のフォルダー</strong> — 前のフォルダーの先頭曲へ。",
        "<strong>前の曲</strong>",
        "<strong>再生 / 一時停止</strong>",
        "<strong>次の曲</strong>",
        "<strong>次のフォルダー</strong> — 次のフォルダーの先頭曲へ。",
        "<strong>シャッフル</strong>",
        "<strong>停止</strong>",
        "<strong>リピート</strong> — タップで切替：オフ（バッジなし） → <strong>R</strong> は現在の曲を繰り返し再生 → <strong>1</strong> は曲を1回再生して停止し、次の曲は再生しません。",
      ]},
      { p: "<strong>プログレスバー：</strong>コントロール下のバーに経過時間と残り時間が表示されます。クリックまたはドラッグでその位置にジャンプします。" },
      { p: "<strong>音量バー：</strong>音量スライダーをドラッグして調整します。スピーカーアイコンをタップすると即座にミュート（音量ゼロ）になり、もう一度タップすると元の音量に戻ります。" },
      { p: "プレイヤーをタップするとプレイリスト内の曲を見つけられます。" },
    ]},
    { heading: "5. 並べ替えと編集", blocks: [
      { p: "曲をドラッグしてフォルダー内または間で並べ替えできます。各曲は名前変更、移動、削除が可能で、元の順序は保持されます。" },
    ]},
    { heading: "6. プレイリストの保存と読み込み", blocks: [
      { p: "<strong>プレイリスト保存</strong> はライブラリ全体（フォルダーと曲の完全データ）を JSON ファイルとしてエクスポートします。" },
      { p: "<strong>プレイリスト読み込み</strong> はタイトルとジャケットを含めて完全に復元します。古いファイルの欠落項目は SUNO から再取得されます。" },
    ]},
    { heading: "7. ジャケット", blocks: [
      { p: "各曲はプレイリストとプレイヤーバーの両方に SUNO のジャケットを表示します（デスクトップ・モバイル共通）。古いキャッシュ項目はページ読込時に自動補完されます。" },
    ]},
    { heading: "8. 外観と言語", blocks: [
      { ul: [
        "<strong>テーマ切替</strong> — ライト/ダーク。",
        "<strong>言語セレクター</strong> — 多言語UI、RTL対応。",
        "<strong>カラースキーム選択</strong> — 6つのパレット（Emerald、Ocean、Sunset、Lavender、Noir Gold、Rose）から選んで、ダーク/ライト両モードのインターフェースに色付けします。選択はブラウザとプレイリストのエクスポートに保存されます。",
      ]},
    ]},
    { heading: "9. モバイル Web アプリ", blocks: [
      { p: "アプリは完全レスポンシブ。スマホのブラウザから曲追加、フォルダー作成、再生、シャッフル、保存・読み込みすべて可能で、デスクトップと同じ機能です。" },
    ]},
    { heading: "10. 概要と免責事項", blocks: [
      { p: "SUNO プレイリストプレイヤーは個人の SUNO リンクを整理する独立した Web アプリです。音声はホストせず、SUNO から直接ストリーミングされます。すべての商標は各所有者に帰属します。" },
    ]},
  ],
};

const ko: ManualContent = {
  back: "← 플레이어로 돌아가기",
  title: "SUNO 플레이리스트 플레이어 — 사용자 매뉴얼",
  subtitle: "데스크톱과 모바일의 모든 기능을 다룬 완전한 가이드.",
  version: "v1.0",
  sections: [
    { heading: "1. 개요", blocks: [
      { p: "SUNO 플레이리스트 플레이어는 <strong>suno.com</strong>의 곡을 수집·정리·재생할 수 있게 해줍니다. SUNO 링크를 붙여 넣으면 제목, 커버, 오디오를 가져와 폴더로 그룹화된 플레이리스트를 만들 수 있습니다." },
    ]},
    { heading: "2. 곡 추가", blocks: [
      { p: "<strong>자동 로드 모드:</strong> 하나 이상의 SUNO URL을 (한 줄에 하나씩) 붙여 넣으면 메타데이터가 자동으로 가져와져 현재 폴더에 추가됩니다." },
      { p: "<strong>수동 모드:</strong> SUNO URL과 사용자 지정 제목을 입력합니다. SUNO 기본 이름을 덮어쓸 때 유용합니다." },
      { p: "두 모드 모두 데스크톱과 모바일에서 동일하게 작동합니다." },
      { p: "<strong>중복 방지:</strong> 붙여넣기 또는 드롭한 SUNO 곡 링크가 어느 폴더의 재생목록에 이미 있는 경우, 앱은 다시 추가하지 않고 황색 경고 배너를 표시합니다: \"⚠️ 이 곡은 이미 재생목록에 있습니다.\"" },
    ]},
    { heading: "3. 폴더", blocks: [
      { ul: [
        "<strong>폴더 만들기</strong> — 관련 곡을 묶기.",
        "<strong>이름 변경 / 삭제</strong> 언제든지 가능.",
        "재생 중인 곡의 폴더는 <strong>자동으로 열립니다</strong>.",
        "플레이어를 탭하면 해당 곡의 폴더로 이동하고 다른 폴더는 접힙니다.",
        "새로 고침 시 모든 폴더는 <strong>접힌</strong> 상태로 시작합니다.",
      ]},
    ]},
    { heading: "4. 플레이어", blocks: [
      { p: "플레이어 바에 커버와 제목이 표시됩니다. 컨트롤:" },
      { ul: [
        "<strong>이전 폴더</strong> — 이전 폴더의 첫 곡으로 이동.",
        "<strong>이전 곡</strong>",
        "<strong>재생 / 일시정지</strong>",
        "<strong>다음 곡</strong>",
        "<strong>다음 폴더</strong> — 다음 폴더의 첫 곡으로 이동.",
        "<strong>셔플</strong>",
        "<strong>정지</strong>",
        "<strong>반복</strong> — 탭하여 전환: 꺼짐 (배지 없음) → <strong>R</strong> 현재 곡을 계속 반복 → <strong>1</strong> 곡을 한 번만 재생한 뒤 정지하고 다음 곡을 재생하지 않음.",
      ]},
      { p: "<strong>진행 막대:</strong> 컨트롤 아래 막대에 경과 시간과 남은 시간이 표시됩니다. 클릭하거나 드래그하면 해당 위치로 이동합니다." },
      { p: "<strong>볼륨 막대:</strong> 볼륨 슬라이더를 드래그하여 조절하세요. 스피커 아이콘을 탭하면 즉시 음소거(볼륨 0)되고, 다시 탭하면 이전 수준으로 복원됩니다." },
      { p: "플레이어를 탭하면 플레이리스트에서 현재 곡을 찾을 수 있습니다." },
    ]},
    { heading: "5. 정렬 및 편집", blocks: [
      { p: "곡을 드래그하여 폴더 내 또는 폴더 간에 재정렬할 수 있습니다. 각 곡은 이름 변경, 이동, 제거가 가능하며 원래 순서는 보존됩니다." },
    ]},
    { heading: "6. 플레이리스트 저장 및 불러오기", blocks: [
      { p: "<strong>플레이리스트 저장</strong>은 전체 라이브러리(폴더와 곡 전체 데이터)를 JSON 파일로 내보냅니다." },
      { p: "<strong>플레이리스트 불러오기</strong>는 제목과 커버를 포함해 그대로 복원합니다. 이전 파일의 누락 항목은 SUNO에서 자동으로 다시 가져옵니다." },
    ]},
    { heading: "7. 커버", blocks: [
      { p: "각 곡은 플레이리스트와 플레이어 바 모두에 SUNO 커버를 표시합니다(데스크톱·모바일 공통). 오래된 캐시 항목은 페이지 로드 시 자동으로 채워집니다." },
    ]},
    { heading: "8. 모양 및 언어", blocks: [
      { ul: [
        "<strong>테마 전환</strong> — 라이트/다크 모드.",
        "<strong>언어 선택기</strong> — 다국어 UI, RTL 지원.",
        "<strong>컬러 스킴 선택기</strong> — 6가지 팔레트(Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) 중 선택하여 다크/라이트 모드 모두에 색상을 입힙니다. 선택은 브라우저와 플레이리스트 내보내기에 저장됩니다.",
      ]},
    ]},
    { heading: "9. 모바일 웹 앱", blocks: [
      { p: "앱은 완전한 반응형입니다. 어떤 모바일 브라우저에서도 곡 추가, 폴더 생성, 재생, 셔플, 저장 및 불러오기를 데스크톱과 동일하게 사용할 수 있습니다." },
    ]},
    { heading: "10. 정보 및 면책조항", blocks: [
      { p: "SUNO 플레이리스트 플레이어는 개인 SUNO 링크 정리를 위한 독립 웹 앱입니다. 오디오를 호스팅하지 않으며 재생은 SUNO에서 직접 스트리밍됩니다. 모든 상표는 각 소유자에게 있습니다." },
    ]},
  ],
};

const hi: ManualContent = {
  back: "← प्लेयर पर वापस",
  title: "SUNO प्लेलिस्ट प्लेयर — उपयोगकर्ता मैनुअल",
  subtitle: "डेस्कटॉप और मोबाइल पर सभी सुविधाओं की पूरी गाइड।",
  version: "v1.0",
  sections: [
    { heading: "1. परिचय", blocks: [
      { p: "SUNO प्लेलिस्ट प्लेयर आपको <strong>suno.com</strong> पर मौजूद गाने इकट्ठा करने, व्यवस्थित करने और चलाने देता है। SUNO लिंक पेस्ट करें और ऐप शीर्षक, कवर और ऑडियो ले आएगा ताकि आप फ़ोल्डरों में बंटी प्लेलिस्ट बना सकें।" },
    ]},
    { heading: "2. गाने जोड़ना", blocks: [
      { p: "<strong>ऑटो-लोड मोड:</strong> एक या अधिक SUNO URL (प्रति पंक्ति एक) पेस्ट करें। ऐप स्वचालित रूप से प्रत्येक ट्रैक का मेटाडेटा लाकर वर्तमान फ़ोल्डर में जोड़ता है।" },
      { p: "<strong>मैनुअल मोड:</strong> SUNO URL और अपना शीर्षक दें। SUNO के डिफ़ॉल्ट नाम को बदलने के लिए उपयोगी।" },
      { p: "दोनों मोड डेस्कटॉप और मोबाइल पर समान रूप से काम करते हैं।" },
      { p: "<strong>डुप्लिकेट सुरक्षा:</strong> यदि किसी भी फ़ोल्डर में प्लेलिस्ट में पहले से मौजूद SUNO गाने का लिंक पेस्ट या ड्रॉप किया जाता है, तो ऐप उसे दोबारा नहीं जोड़ेगा और एक एम्बर चेतावनी बैनर दिखाएगा: \"⚠️ यह गाना पहले से ही आपकी प्लेलिस्ट में है।\"" },
    ]},
    { heading: "3. फ़ोल्डर", blocks: [
      { ul: [
        "<strong>फ़ोल्डर बनाएँ</strong> — संबंधित गानों को समूहीकृत करें।",
        "<strong>नाम बदलें / हटाएँ</strong> कभी भी।",
        "जो गाना चल रहा है उसका फ़ोल्डर <strong>स्वतः खुलता है</strong>।",
        "प्लेयर पर टैप करने से उस गाने के फ़ोल्डर पर जाते हैं और बाकी संकुचित हो जाते हैं।",
        "रीलोड पर सभी फ़ोल्डर <strong>बंद</strong> रहते हैं।",
      ]},
    ]},
    { heading: "4. प्लेयर", blocks: [
      { p: "प्लेयर बार वर्तमान गाने की कवर और शीर्षक दिखाता है। नियंत्रण:" },
      { ul: [
        "<strong>पिछला फ़ोल्डर</strong> — पिछले फ़ोल्डर के पहले गाने पर जाएँ।",
        "<strong>पिछला गाना</strong>",
        "<strong>चलाएँ / रोकें</strong>",
        "<strong>अगला गाना</strong>",
        "<strong>अगला फ़ोल्डर</strong> — अगले फ़ोल्डर के पहले गाने पर जाएँ।",
        "<strong>शफ़ल</strong>",
        "<strong>रोकें</strong>",
        "<strong>दोहराएँ</strong> — टैप करके बदलें: बंद (कोई बैज नहीं) → <strong>R</strong> वर्तमान गाना लगातार दोहराता है → <strong>1</strong> गाना एक बार चलाकर रुक जाता है और आगे कोई गाना नहीं चलता।",
      ]},
      { p: "<strong>प्रगति पट्टी:</strong> नियंत्रणों के नीचे की पट्टी में बीता और बचा समय दिखता है। क्लिक या खींचकर उस स्थान पर जाएँ।" },
      { p: "<strong>वॉल्यूम पट्टी:</strong> वॉल्यूम स्लाइडर खींचकर आवाज़ ठीक करें। स्पीकर आइकन टैप करने से तुरंत म्यूट (वॉल्यूम शून्य) हो जाएगा; दोबारा टैप करने से पिछला स्तर वापस आएगा।" },
      { p: "प्लेयर पर टैप करके प्लेलिस्ट में गाने को ढूँढें।" },
    ]},
    { heading: "5. पुनः क्रम और संपादन", blocks: [
      { p: "गानों को खींचकर फ़ोल्डर के अंदर या बीच में पुनर्व्यवस्थित करें। प्रत्येक गाने का नाम बदला, स्थानांतरित या हटाया जा सकता है। मूल क्रम सुरक्षित रहता है।" },
    ]},
    { heading: "6. प्लेलिस्ट सहेजें और लोड करें", blocks: [
      { p: "<strong>प्लेलिस्ट सहेजें</strong> पूरी लाइब्रेरी — फ़ोल्डर <em>और</em> गानों का पूरा डेटा — को JSON फ़ाइल के रूप में निर्यात करता है।" },
      { p: "<strong>प्लेलिस्ट लोड करें</strong> शीर्षक और कवर सहित ठीक वैसे ही पुनर्स्थापित करता है। पुरानी फ़ाइलों में गुम फ़ील्ड SUNO से स्वचालित रूप से पुनः प्राप्त किए जाते हैं।" },
    ]},
    { heading: "7. कवर आर्ट", blocks: [
      { p: "हर गाना अपनी SUNO कवर को प्लेलिस्ट और प्लेयर बार दोनों में दिखाता है (डेस्कटॉप और मोबाइल)। पुराने कैश की प्रविष्टियाँ पेज लोड पर स्वचालित रूप से भरी जाती हैं।" },
    ]},
    { heading: "8. रूप और भाषा", blocks: [
      { ul: [
        "<strong>थीम टॉगल</strong> — हल्की/गहरी मोड।",
        "<strong>भाषा चयनकर्ता</strong> — बहुभाषी UI, RTL समर्थन।",
        "<strong>कलर स्कीम चयनकर्ता</strong> — छह पैलेट (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) में से चुनें जो डार्क और लाइट दोनों मोड में इंटरफ़ेस को रंगते हैं। आपकी पसंद ब्राउज़र और प्लेलिस्ट निर्यात में सेव होती है।",
      ]},
    ]},
    { heading: "9. मोबाइल वेब ऐप", blocks: [
      { p: "ऐप पूरी तरह उत्तरदायी है। किसी भी मोबाइल ब्राउज़र से गाने जोड़ें, फ़ोल्डर बनाएँ, चलाएँ, शफ़ल करें, सहेजें और लोड करें — डेस्कटॉप जैसी ही सुविधाएँ।" },
    ]},
    { heading: "10. परिचय और अस्वीकरण", blocks: [
      { p: "SUNO प्लेलिस्ट प्लेयर व्यक्तिगत SUNO लिंक व्यवस्थित करने के लिए एक स्वतंत्र वेब ऐप है। यह ऑडियो होस्ट नहीं करता; प्लेबैक SUNO से सीधे स्ट्रीम होता है। सभी ट्रेडमार्क उनके संबंधित स्वामियों के हैं।" },
    ]},
  ],
};

const ar: ManualContent = {
  back: "← العودة إلى المشغل",
  title: "مشغّل قوائم SUNO — دليل المستخدم",
  subtitle: "دليل كامل لجميع الميزات على الحاسوب والهاتف.",
  version: "v1.0",
  sections: [
    { heading: "1. نظرة عامة", blocks: [
      { p: "يتيح لك مشغّل قوائم SUNO جمع وتنظيم وتشغيل المقاطع المستضافة على <strong>suno.com</strong>. الصق رابط SUNO وسيقوم التطبيق بجلب العنوان والغلاف والصوت لتُنشئ قوائم تشغيل مجمّعة في مجلدات." },
    ]},
    { heading: "2. إضافة الأغاني", blocks: [
      { p: "<strong>وضع التحميل التلقائي:</strong> الصق رابطاً واحداً أو أكثر من SUNO (رابط لكل سطر). يجلب التطبيق بيانات كل مقطع تلقائياً ويضيفه إلى المجلد الحالي." },
      { p: "<strong>الوضع اليدوي:</strong> الصق رابط SUNO وأدخل عنواناً مخصصاً. مفيد لاستبدال الاسم الافتراضي." },
      { p: "كلا الوضعين يعملان بنفس الطريقة على الحاسوب والهاتف." },
      { p: "<strong>الحماية من التكرار:</strong> إذا كان رابط أغنية SUNO الملصق أو المُسقَط موجودًا بالفعل في قائمة التشغيل داخل أي مجلد، فلن يعيد التطبيق إضافته وسيظهر شريط تحذيري كهرماني: \"⚠️ هذه الأغنية موجودة بالفعل في قائمة التشغيل الخاصة بك.\"" },
    ]},
    { heading: "3. المجلدات", blocks: [
      { ul: [
        "<strong>إنشاء مجلد</strong> — لتجميع الأغاني المرتبطة.",
        "<strong>إعادة تسمية / حذف</strong> المجلدات في أي وقت.",
        "المجلد الذي يحتوي الأغنية الحالية <strong>يُفتح تلقائياً</strong>.",
        "النقر على المشغّل ينقلك إلى مجلد تلك الأغنية ويطوي الباقي.",
        "عند إعادة التحميل تبدأ كل المجلدات <strong>مطوية</strong>.",
      ]},
    ]},
    { heading: "4. المشغّل", blocks: [
      { p: "يعرض شريط المشغّل الغلاف والعنوان. عناصر التحكم:" },
      { ul: [
        "<strong>المجلد السابق</strong> — الانتقال لأول أغنية في المجلد السابق.",
        "<strong>الأغنية السابقة</strong>",
        "<strong>تشغيل / إيقاف مؤقت</strong>",
        "<strong>الأغنية التالية</strong>",
        "<strong>المجلد التالي</strong> — الانتقال لأول أغنية في المجلد التالي.",
        "<strong>عشوائي</strong>",
        "<strong>إيقاف</strong>",
        "<strong>التكرار</strong> — اضغط للتبديل: إيقاف (بدون شارة) ← <strong>R</strong> يكرّر الأغنية الحالية بلا نهاية ← <strong>1</strong> يشغّل الأغنية مرة واحدة ثم يتوقف دون تشغيل أي أغنية أخرى.",
      ]},
      { p: "<strong>شريط التقدم:</strong> الشريط أسفل الأزرار يعرض الوقت المنقضي والمتبقي. انقر أو اسحب للانتقال إلى ذلك الموضع." },
      { p: "<strong>شريط الصوت:</strong> اسحب منزلق الصوت لتعديل مستوى الصوت. انقر أيقونة السماعة لكتم الصوت فوراً (صفر صوت)؛ انقر مرة أخرى لاستعادة المستوى السابق." },
      { p: "انقر على المشغّل لتحديد موقع الأغنية في القائمة." },
    ]},
    { heading: "5. إعادة الترتيب والتحرير", blocks: [
      { p: "اسحب الأغاني لإعادة ترتيبها داخل المجلدات أو بينها. يمكن إعادة تسمية كل أغنية أو نقلها أو حذفها مع الحفاظ على الترتيب الأصلي." },
    ]},
    { heading: "6. حفظ وتحميل القوائم", blocks: [
      { p: "<strong>حفظ القائمة</strong> يصدّر مكتبتك بالكامل (المجلدات وبيانات الأغاني) كملف JSON للنسخ الاحتياطي أو المشاركة." },
      { p: "<strong>تحميل القائمة</strong> يستعيدها كما هي مع العناوين والأغلفة. الحقول الناقصة في الملفات القديمة تُجلب تلقائياً من SUNO." },
    ]},
    { heading: "7. الأغلفة", blocks: [
      { p: "تظهر صورة غلاف SUNO لكل أغنية في القائمة وفي شريط المشغّل، على الحاسوب والهاتف. تُستكمل الإدخالات القديمة المخزّنة تلقائياً عند تحميل الصفحة." },
    ]},
    { heading: "8. المظهر واللغة", blocks: [
      { ul: [
        "<strong>تبديل النمط</strong> — فاتح/داكن.",
        "<strong>منتقي اللغة</strong> — واجهة متعددة اللغات بدعم RTL.",
        "<strong>منتقي مخطط الألوان</strong> — اختر من بين ستة لوحات (Emerald، Ocean، Sunset، Lavender، Noir Gold، Rose) لصبغ الواجهة في الوضعين الداكن والفاتح. يتم حفظ اختيارك في المتصفح وفي صادر قوائم التشغيل.",
      ]},
    ]},
    { heading: "9. تطبيق الويب على الجوال", blocks: [
      { p: "التطبيق متجاوب بالكامل. يمكنك إضافة الأغاني وإنشاء المجلدات والتشغيل والخلط والحفظ والتحميل من أي متصفح جوال — بنفس ميزات الحاسوب." },
    ]},
    { heading: "10. حول وإخلاء المسؤولية", blocks: [
      { p: "مشغّل قوائم SUNO تطبيق ويب مستقل لتنظيم روابط SUNO الشخصية. لا يستضيف الصوت؛ يتم البث مباشرة من SUNO. جميع العلامات التجارية لأصحابها." },
    ]},
  ],
};

const ms: ManualContent = {
  back: "← Kembali ke Pemain",
  title: "Pemain Senarai SUNO — Manual Pengguna",
  subtitle: "Panduan lengkap semua ciri di desktop dan mudah alih.",
  version: "v1.0",
  sections: [
    { heading: "1. Gambaran Keseluruhan", blocks: [
      { p: "Pemain Senarai SUNO membolehkan anda mengumpul, menyusun dan memainkan lagu di <strong>suno.com</strong>. Tampal pautan SUNO dan apl akan mengambil tajuk, gambar kulit dan audio supaya anda boleh membina senarai dalam folder." },
    ]},
    { heading: "2. Menambah Lagu", blocks: [
      { p: "<strong>Mod muat-auto:</strong> Tampal satu atau lebih URL SUNO (satu setiap baris). Apl mengambil metadata setiap lagu dan menambahkannya ke folder semasa." },
      { p: "<strong>Mod manual:</strong> Tampal URL SUNO dan beri tajuk tersuai untuk menggantikan nama lalai SUNO." },
      { p: "Kedua-dua mod berfungsi sama di desktop dan mudah alih." },
      { p: "<strong>Perlindungan pendua:</strong> Jika pautan lagu SUNO yang ditampal atau dilepas sudah wujud dalam senarai main dalam mana-mana folder, apl tidak akan menambahnya semula dan akan memaparkan amaran amber: \"⚠️ Lagu ini sudah dalam senarai main anda.\"" },
    ]},
    { heading: "3. Folder", blocks: [
      { ul: [
        "<strong>Cipta folder</strong> — kumpulkan lagu berkaitan.",
        "<strong>Namakan semula / padam</strong> bila-bila masa.",
        "Folder lagu yang dimainkan akan <strong>terbuka secara automatik</strong>.",
        "Ketuk pemain untuk melompat ke folder lagu itu; folder lain akan ditutup.",
        "Selepas muat semula, semua folder akan <strong>tertutup</strong>.",
      ]},
    ]},
    { heading: "4. Pemain", blocks: [
      { p: "Bar pemain menunjukkan kulit dan tajuk lagu. Kawalan:" },
      { ul: [
        "<strong>Folder sebelum</strong> — lagu pertama folder sebelumnya.",
        "<strong>Lagu sebelum</strong>",
        "<strong>Main / Jeda</strong>",
        "<strong>Lagu seterusnya</strong>",
        "<strong>Folder seterusnya</strong> — lagu pertama folder seterusnya.",
        "<strong>Rawak</strong>",
        "<strong>Henti</strong>",
        "<strong>Ulang</strong> — ketuk untuk berganti: mati (tanpa lencana) → <strong>R</strong> mengulang lagu saat ini terus-menerus → <strong>1</strong> memutar lagu sekali lalu berhenti tanpa lanjut ke lagu lain.",
      ]},
      { p: "<strong>Bar kemajuan:</strong> Bar di bawah kawalan menunjukkan masa berlalu dan masa tinggal. Klik atau seret untuk melompat ke kedudukan itu." },
      { p: "<strong>Bar kelantangan:</strong> Seret pelangsir kelantangan untuk laraskan. Ketuk ikon pembesar suara untuk senyap segera (kelantangan sifar); ketuk lagi untuk pulihkan tahap sebelumnya." },
      { p: "Ketuk pemain untuk mencari lagu semasa dalam senarai." },
    ]},
    { heading: "5. Susun Semula & Edit", blocks: [
      { p: "Seret lagu untuk menyusun semula dalam atau antara folder. Setiap lagu boleh dinamakan semula, dipindah atau dialih keluar. Susunan asal disimpan untuk dipulihkan." },
    ]},
    { heading: "6. Simpan & Muat Senarai", blocks: [
      { p: "<strong>Simpan Senarai</strong> mengeksport seluruh perpustakaan (folder dan data penuh lagu) sebagai fail JSON untuk sandaran atau kongsian." },
      { p: "<strong>Muat Senarai</strong> memulihkan semuanya termasuk tajuk dan kulit. Medan yang hilang dalam fail lama diambil semula daripada SUNO." },
    ]},
    { heading: "7. Gambar Kulit", blocks: [
      { p: "Setiap lagu memaparkan kulit SUNO dalam senarai dan bar pemain, di desktop dan mudah alih. Catatan lama dalam cache diisi secara automatik semasa halaman dimuat." },
    ]},
    { heading: "8. Penampilan & Bahasa", blocks: [
      { ul: [
        "<strong>Togol tema</strong> — mod cerah/gelap.",
        "<strong>Pemilih bahasa</strong> — UI berbilang bahasa, sokongan RTL.",
        "<strong>Pemilih skema warna</strong> — pilih daripada enam palet (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) yang mewarnai antara muka dalam mod gelap dan cerah. Pilihan anda disimpan dalam pelayar dan eksport senarai main.",
      ]},
    ]},
    { heading: "9. Apl Web Mudah Alih", blocks: [
      { p: "Apl ini sepenuhnya responsif. Tambah lagu, cipta folder, mainkan, rawak, simpan dan muat senarai dari mana-mana pelayar telefon — sama seperti desktop." },
    ]},
    { heading: "10. Mengenai & Penafian", blocks: [
      { p: "Pemain Senarai SUNO ialah apl web bebas untuk mengurus pautan SUNO peribadi. Ia tidak menghos audio; main balik dialirkan terus dari SUNO. Semua tanda dagangan adalah milik pemiliknya." },
    ]},
  ],
};

const id: ManualContent = {
  back: "← Kembali ke Pemutar",
  title: "Pemutar Daftar SUNO — Panduan Pengguna",
  subtitle: "Panduan lengkap semua fitur di desktop dan ponsel.",
  version: "v1.0",
  sections: [
    { heading: "1. Ringkasan", blocks: [
      { p: "Pemutar Daftar SUNO memungkinkan Anda mengumpulkan, mengatur, dan memainkan lagu yang di-host di <strong>suno.com</strong>. Tempel tautan SUNO, dan aplikasi akan mengambil judul, sampul, dan audio sehingga Anda dapat membuat daftar putar yang dikelompokkan dalam folder." },
    ]},
    { heading: "2. Menambah Lagu", blocks: [
      { p: "<strong>Mode muat-otomatis:</strong> Tempel satu atau lebih URL SUNO (satu per baris). Aplikasi otomatis mengambil metadata setiap trek dan menambahkannya ke folder saat ini." },
      { p: "<strong>Mode manual:</strong> Tempel URL SUNO dan masukkan judul kustom untuk mengganti nama bawaan SUNO." },
      { p: "Kedua mode bekerja sama di desktop dan ponsel." },
      { p: "<strong>Perlindungan duplikat:</strong> Jika tautan lagu SUNO yang ditempel atau dijatuhkan sudah ada di daftar putar dalam folder mana pun, aplikasi tidak akan menambahkannya lagi dan akan menampilkan peringatan warna amber: \"⚠️ Lagu ini sudah ada dalam daftar putarmu.\"" },
    ]},
    { heading: "3. Folder", blocks: [
      { ul: [
        "<strong>Buat folder</strong> — kelompokkan lagu terkait.",
        "<strong>Ubah nama / hapus</strong> kapan saja.",
        "Folder lagu yang sedang diputar <strong>terbuka otomatis</strong>.",
        "Ketuk pemutar untuk melompat ke folder lagu tersebut; lainnya akan diciutkan.",
        "Saat dimuat ulang, semua folder dimulai dalam keadaan <strong>diciutkan</strong>.",
      ]},
    ]},
    { heading: "4. Pemutar", blocks: [
      { p: "Bilah pemutar menampilkan sampul dan judul. Kontrol:" },
      { ul: [
        "<strong>Folder sebelumnya</strong> — lagu pertama folder sebelumnya.",
        "<strong>Lagu sebelumnya</strong>",
        "<strong>Putar / Jeda</strong>",
        "<strong>Lagu berikutnya</strong>",
        "<strong>Folder berikutnya</strong> — lagu pertama folder berikutnya.",
        "<strong>Acak</strong>",
        "<strong>Hentikan</strong>",
        "<strong>Ulang</strong> — ketik untuk menukar: mati (tanpa lencana) → <strong>R</strong> mengulang lagu semasa tanpa henti → <strong>1</strong> memainkan lagu sekali kemudian berhenti tanpa meneruskan ke lagu lain.",
      ]},
      { p: "<strong>Bilah progres:</strong> Bilah di bawah kontrol menampilkan waktu berlalu dan tersisa. Klik atau seret untuk melompat ke posisi itu." },
      { p: "<strong>Bilah volume:</strong> Seret penggeser volume untuk menyesuaikan. Ketuk ikon speaker untuk langsung membisukan (volume nol); ketuk lagi untuk mengembalikan level sebelumnya." },
      { p: "Ketuk pemutar untuk menemukan lagu di daftar putar." },
    ]},
    { heading: "5. Atur Ulang & Edit", blocks: [
      { p: "Seret lagu untuk mengatur ulang di dalam atau antar folder. Setiap lagu dapat diubah namanya, dipindahkan, atau dihapus. Urutan asli tetap tersimpan." },
    ]},
    { heading: "6. Simpan & Muat Daftar Putar", blocks: [
      { p: "<strong>Simpan Daftar</strong> mengekspor seluruh pustaka (folder dan data lagu lengkap) sebagai berkas JSON untuk cadangan atau berbagi." },
      { p: "<strong>Muat Daftar</strong> memulihkan semuanya termasuk judul dan sampul. Bidang yang hilang pada berkas lama diambil ulang dari SUNO." },
    ]},
    { heading: "7. Sampul", blocks: [
      { p: "Setiap lagu menampilkan sampul SUNO di daftar putar dan bilah pemutar, di desktop maupun ponsel. Entri lama di cache diisi otomatis saat halaman dimuat." },
    ]},
    { heading: "8. Tampilan & Bahasa", blocks: [
      { ul: [
        "<strong>Pengalih tema</strong> — mode terang/gelap.",
        "<strong>Pemilih bahasa</strong> — UI multibahasa dengan dukungan RTL.",
        "<strong>Pemilih skema warna</strong> — pilih dari enam palet (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) yang mewarnai antarmuka dalam mode gelap dan terang. Pilihan Anda disimpan di browser dan ekspor daftar putar.",
      ]},
    ]},
    { heading: "9. Aplikasi Web Mobile", blocks: [
      { p: "Aplikasi sepenuhnya responsif. Tambahkan lagu, buat folder, putar, acak, simpan, dan muat daftar dari peramban ponsel mana pun — fitur sama dengan desktop." },
    ]},
    { heading: "10. Tentang & Sanggahan", blocks: [
      { p: "Pemutar Daftar SUNO adalah aplikasi web independen untuk mengatur tautan SUNO pribadi. Tidak meng-host audio; pemutaran dialirkan langsung dari SUNO. Semua merek dagang milik pemiliknya masing-masing." },
    ]},
  ],
};

const vi: ManualContent = {
  back: "← Quay lại trình phát",
  title: "Trình phát danh sách SUNO — Hướng dẫn sử dụng",
  subtitle: "Hướng dẫn đầy đủ mọi tính năng trên máy tính và di động.",
  version: "v1.0",
  sections: [
    { heading: "1. Tổng quan", blocks: [
      { p: "Trình phát danh sách SUNO cho phép bạn thu thập, sắp xếp và phát các bản nhạc trên <strong>suno.com</strong>. Dán liên kết SUNO và ứng dụng sẽ lấy tiêu đề, ảnh bìa và âm thanh để bạn xây dựng danh sách phát theo thư mục." },
    ]},
    { heading: "2. Thêm bài hát", blocks: [
      { p: "<strong>Chế độ tự tải:</strong> Dán một hoặc nhiều URL SUNO (mỗi dòng một). Ứng dụng tự động lấy dữ liệu của từng bài và thêm vào thư mục hiện tại." },
      { p: "<strong>Chế độ thủ công:</strong> Dán URL SUNO và nhập tiêu đề tùy chỉnh, hữu ích khi muốn thay tên mặc định của SUNO." },
      { p: "Cả hai chế độ hoạt động giống nhau trên máy tính và di động." },
      { p: "<strong>Bảo vệ trùng lặp:</strong> Nếu liên kết bài hát SUNO đã dán hoặc thả vào đã có trong danh sách phát ở bất kỳ thư mục nào, ứng dụng sẽ không thêm lại và hiển thị cảnh báo màu hổ phách: \"⚠️ Bài hát này đã có trong danh sách phát của bạn.\"" },
    ]},
    { heading: "3. Thư mục", blocks: [
      { ul: [
        "<strong>Tạo thư mục</strong> — gom các bài liên quan.",
        "<strong>Đổi tên / xóa</strong> bất kỳ lúc nào.",
        "Thư mục chứa bài đang phát sẽ <strong>tự mở</strong>.",
        "Chạm vào trình phát sẽ nhảy đến thư mục bài đó và thu gọn các thư mục khác.",
        "Khi tải lại, mọi thư mục đều <strong>thu gọn</strong>.",
      ]},
    ]},
    { heading: "4. Trình phát", blocks: [
      { p: "Thanh phát hiển thị ảnh bìa và tiêu đề. Điều khiển:" },
      { ul: [
        "<strong>Thư mục trước</strong> — đến bài đầu của thư mục trước.",
        "<strong>Bài trước</strong>",
        "<strong>Phát / Tạm dừng</strong>",
        "<strong>Bài kế tiếp</strong>",
        "<strong>Thư mục kế tiếp</strong> — đến bài đầu của thư mục kế tiếp.",
        "<strong>Phát ngẫu nhiên</strong>",
        "<strong>Dừng</strong>",
        "<strong>Lặp</strong> — chạm để chuyển: tắt (không có huy hiệu) → <strong>R</strong> lặp lại bài hiện tại liên tục → <strong>1</strong> phát bài một lần rồi dừng, không phát bài nào tiếp theo.",
      ]},
      { p: "<strong>Thanh tiến trình:</strong> Thanh bên dưới điều khiển hiển thị thời gian đã phát và còn lại. Nhấn hoặc kéo để nhảy đến vị trí đó." },
      { p: "<strong>Thanh âm lượng:</strong> Kéo thanh trượt để điều chỉnh âm lượng. Chạm biểu tượng loa để tắt tiếng ngay (âm lượng về 0); chạm lại để khôi phục mức trước đó." },
      { p: "Chạm vào trình phát để định vị bài trong danh sách." },
    ]},
    { heading: "5. Sắp xếp & chỉnh sửa", blocks: [
      { p: "Kéo bài để sắp xếp lại trong hoặc giữa các thư mục. Mỗi bài có thể đổi tên, di chuyển hoặc xóa. Thứ tự gốc được giữ để khôi phục." },
    ]},
    { heading: "6. Lưu & tải danh sách", blocks: [
      { p: "<strong>Lưu danh sách</strong> xuất toàn bộ thư viện (thư mục và dữ liệu đầy đủ của bài) ra tệp JSON để sao lưu hoặc chia sẻ." },
      { p: "<strong>Tải danh sách</strong> khôi phục y nguyên kèm tiêu đề và ảnh bìa. Trường thiếu trong tệp cũ được lấy lại từ SUNO." },
    ]},
    { heading: "7. Ảnh bìa", blocks: [
      { p: "Mỗi bài hiển thị ảnh bìa SUNO trong danh sách và thanh phát, trên máy tính và di động. Mục cũ trong bộ nhớ đệm được tự bổ sung khi tải trang." },
    ]},
    { heading: "8. Giao diện & ngôn ngữ", blocks: [
      { ul: [
        "<strong>Chuyển chủ đề</strong> — sáng/tối.",
        "<strong>Chọn ngôn ngữ</strong> — UI đa ngôn ngữ, hỗ trợ RTL.",
        "<strong>Bộ chọn bảng màu</strong> — chọn từ sáu bảng màu (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) để tô màu giao diện ở cả chế độ tối và sáng. Lựa chọn của bạn được lưu trong trình duyệt và xuất danh sách phát.",
      ]},
    ]},
    { heading: "9. Ứng dụng web di động", blocks: [
      { p: "Ứng dụng đáp ứng đầy đủ. Bạn có thể thêm bài, tạo thư mục, phát, ngẫu nhiên, lưu và tải danh sách từ trình duyệt di động — cùng tính năng như máy tính." },
    ]},
    { heading: "10. Giới thiệu & miễn trừ", blocks: [
      { p: "Trình phát danh sách SUNO là ứng dụng web độc lập để sắp xếp các liên kết SUNO cá nhân. Nó không lưu trữ âm thanh; việc phát được phát trực tiếp từ SUNO. Mọi nhãn hiệu thuộc về chủ sở hữu tương ứng." },
    ]},
  ],
};

const th: ManualContent = {
  back: "← กลับไปที่เครื่องเล่น",
  title: "ตัวเล่นเพลย์ลิสต์ SUNO — คู่มือผู้ใช้",
  subtitle: "คู่มือฟีเจอร์ทั้งหมดสำหรับเดสก์ท็อปและมือถือ",
  version: "v1.0",
  sections: [
    { heading: "1. ภาพรวม", blocks: [
      { p: "ตัวเล่นเพลย์ลิสต์ SUNO ให้คุณรวบรวม จัดระเบียบ และเล่นเพลงจาก <strong>suno.com</strong> วางลิงก์ SUNO แล้วแอปจะดึงชื่อเพลง ปกอัลบั้ม และเสียงให้คุณสร้างเพลย์ลิสต์ที่จัดกลุ่มเป็นโฟลเดอร์" },
    ]},
    { heading: "2. การเพิ่มเพลง", blocks: [
      { p: "<strong>โหมดโหลดอัตโนมัติ:</strong> วาง URL SUNO หนึ่งรายการขึ้นไป (บรรทัดละหนึ่ง) แอปจะดึงข้อมูลแต่ละเพลงและเพิ่มลงในโฟลเดอร์ปัจจุบันโดยอัตโนมัติ" },
      { p: "<strong>โหมดด้วยตนเอง:</strong> วาง URL SUNO พร้อมตั้งชื่อเอง เหมาะสำหรับการแทนที่ชื่อเริ่มต้นของ SUNO" },
      { p: "ทั้งสองโหมดทำงานเหมือนกันบนเดสก์ท็อปและมือถือ" },
      { p: "<strong>ป้องกันการซ้ำ:</strong> หากลิงก์เพลง SUNO ที่วางหรือลากมามีอยู่ในเพลย์ลิสต์แล้วในโฟลเดอร์ใดก็ตาม แอปจะไม่เพิ่มซ้ำ และจะแสดงแถบเตือนสีเหลืองอำพัน: \"⚠️ เพลงนี้อยู่ในเพลย์ลิสต์ของคุณแล้ว\"" },
    ]},
    { heading: "3. โฟลเดอร์", blocks: [
      { ul: [
        "<strong>สร้างโฟลเดอร์</strong> — รวมเพลงที่เกี่ยวข้อง",
        "<strong>เปลี่ยนชื่อ / ลบ</strong> ได้ทุกเมื่อ",
        "โฟลเดอร์ของเพลงที่กำลังเล่นจะ<strong>เปิดอัตโนมัติ</strong>",
        "แตะที่ตัวเล่นเพื่อกระโดดไปโฟลเดอร์ของเพลงนั้น และยุบโฟลเดอร์อื่น",
        "เมื่อรีโหลด โฟลเดอร์ทั้งหมดจะ<strong>ยุบ</strong>",
      ]},
    ]},
    { heading: "4. ตัวเล่น", blocks: [
      { p: "แถบตัวเล่นแสดงปกและชื่อเพลง ตัวควบคุม:" },
      { ul: [
        "<strong>โฟลเดอร์ก่อนหน้า</strong> — ไปที่เพลงแรกของโฟลเดอร์ก่อนหน้า",
        "<strong>เพลงก่อนหน้า</strong>",
        "<strong>เล่น / หยุดชั่วคราว</strong>",
        "<strong>เพลงถัดไป</strong>",
        "<strong>โฟลเดอร์ถัดไป</strong> — ไปที่เพลงแรกของโฟลเดอร์ถัดไป",
        "<strong>สุ่ม</strong>",
        "<strong>หยุด</strong>",
        "<strong>วนซ้ำ</strong> — แตะเพื่อสลับ: ปิด (ไม่มีป้าย) → <strong>R</strong> เล่นเพลงปัจจุบันซ้ำไม่จบ → <strong>1</strong> เล่นเพลงหนึ่งครั้งแล้วหยุด ไม่เล่นเพลงถัดไป",
      ]},
      { p: "<strong>แถบความคืบหน้า:</strong> แถบด้านล่างของตัวควบคุมแสดงเวลาที่เล่นไปและเวลาที่เหลือ คลิกหรือลากเพื่อข้ามไปยังตำแหน่งนั้น" },
      { p: "<strong>แถบระดับเสียง:</strong> ลากตัวปรับระดับเสียงเพื่อปรับความดัง แตะไอคอนลำโพงเพื่อปิดเสียงทันที (ระดับเสียงเป็นศูนย์) แตะอีกครั้งเพื่อคืนค่าระดับเดิม" },
      { p: "แตะตัวเล่นเพื่อค้นหาเพลงในรายการ" },
    ]},
    { heading: "5. การจัดเรียงและแก้ไข", blocks: [
      { p: "ลากเพลงเพื่อจัดเรียงในหรือระหว่างโฟลเดอร์ แต่ละเพลงเปลี่ยนชื่อ ย้าย หรือลบได้ ลำดับเดิมจะถูกเก็บไว้เพื่อย้อนกลับ" },
    ]},
    { heading: "6. บันทึกและโหลดเพลย์ลิสต์", blocks: [
      { p: "<strong>บันทึกเพลย์ลิสต์</strong> ส่งออกไลบรารีทั้งหมด (โฟลเดอร์และข้อมูลเพลงครบถ้วน) เป็นไฟล์ JSON เพื่อสำรองหรือแชร์" },
      { p: "<strong>โหลดเพลย์ลิสต์</strong> กู้คืนตามเดิม รวมชื่อและปก ฟิลด์ที่ขาดในไฟล์เก่าจะถูกดึงจาก SUNO อีกครั้งโดยอัตโนมัติ" },
    ]},
    { heading: "7. ปกเพลง", blocks: [
      { p: "ทุกเพลงจะแสดงปก SUNO ทั้งในเพลย์ลิสต์และแถบตัวเล่น ทั้งบนเดสก์ท็อปและมือถือ รายการแคชเก่าจะถูกเติมเต็มอัตโนมัติเมื่อโหลดหน้า" },
    ]},
    { heading: "8. รูปลักษณ์และภาษา", blocks: [
      { ul: [
        "<strong>สลับธีม</strong> — โหมดสว่าง/มืด",
        "<strong>เลือกภาษา</strong> — UI หลายภาษา รองรับ RTL",
        "<strong>ตัวเลือกธีมสี</strong> — เลือกจากหกพาเลต (Emerald, Ocean, Sunset, Lavender, Noir Gold, Rose) เพื่อระบายสีอินเตอร์เฟซในโหมดมืดและสว่าง การเลือกจะถูกบันทึกในเบราว์เซอร์และการส่งออกเพลย์ลิสต์",
      ]},
    ]},
    { heading: "9. เว็บแอปบนมือถือ", blocks: [
      { p: "แอปรองรับทุกขนาดหน้าจอ เพิ่มเพลง สร้างโฟลเดอร์ เล่น สุ่ม บันทึก และโหลดเพลย์ลิสต์จากเบราว์เซอร์มือถือใดก็ได้ — มีฟีเจอร์เหมือนเดสก์ท็อป" },
    ]},
    { heading: "10. เกี่ยวกับและข้อปฏิเสธความรับผิด", blocks: [
      { p: "ตัวเล่นเพลย์ลิสต์ SUNO เป็นเว็บแอปอิสระสำหรับจัดระเบียบลิงก์ SUNO ส่วนตัว ไม่ได้โฮสต์เสียง การเล่นสตรีมจาก SUNO โดยตรง เครื่องหมายการค้าทั้งหมดเป็นของเจ้าของเครื่องหมายนั้น" },
    ]},
  ],
};

const MANUAL: Record<LangCode, ManualContent> = {
  en, es, pt, it, de, fr, zh, yue, ja, ko, hi, ar, ms, id, vi, th,
};

// Section covering the floating quick-control tab, Collapse All, and Back to Top.
const QUICK_CONTROLS: Record<LangCode, ManualSection> = {
  en: { heading: "11. Floating Quick Controls", blocks: [
    { p: "A small floating tab stays pinned to the right edge of the screen so you never have to scroll back to the top." },
    { ul: [
      "<strong>Play / Pause</strong> — start or stop the current song from anywhere on the page. It is greyed out when no song is selected.",
      "<strong>Now playing</strong> — the title of the current song is shown on the tab.",
      "<strong>Collapse all folders</strong> — closes every open folder in one tap. It is greyed out when no folder is open. The same button is also available in the playlist area.",
      "<strong>Back to the top</strong> — appears once you scroll down and smoothly returns you to the top of the page.",
      "<strong>Jump to the bottom</strong> — appears when there is still more page below and smoothly takes you to the end of the page.",
    ]},
  ]},
  es: { heading: "11. Controles rápidos flotantes", blocks: [
    { p: "Una pequeña pestaña flotante permanece fijada en el borde derecho de la pantalla para que nunca tengas que volver arriba." },
    { ul: [
      "<strong>Reproducir / Pausa</strong> — inicia o detiene la canción actual desde cualquier parte de la página. Se desactiva si no hay canción seleccionada.",
      "<strong>Reproduciendo</strong> — el título de la canción actual se muestra en la pestaña.",
      "<strong>Contraer todas las carpetas</strong> — cierra todas las carpetas abiertas con un toque. Se desactiva si no hay ninguna abierta. El mismo botón está también en la lista.",
      "<strong>Volver arriba</strong> — aparece al desplazarte hacia abajo y te lleva suavemente al inicio de la página.",
      "<strong>Ir al final</strong> — aparece cuando queda más página por debajo y te lleva suavemente al final de la página.",
    ]},
  ]},
  pt: { heading: "11. Controlos rápidos flutuantes", blocks: [
    { p: "Um pequeno separador flutuante fica fixo na margem direita do ecrã para nunca teres de voltar ao topo." },
    { ul: [
      "<strong>Reproduzir / Pausa</strong> — inicia ou para a música atual a partir de qualquer ponto da página. Fica inativo se não houver música selecionada.",
      "<strong>A tocar</strong> — o título da música atual aparece no separador.",
      "<strong>Recolher todas as pastas</strong> — fecha todas as pastas abertas com um toque. Fica inativo se nenhuma estiver aberta. O mesmo botão existe na área da playlist.",
      "<strong>Voltar ao topo</strong> — aparece quando desces a página e leva-te suavemente de volta ao início.",
      "<strong>Ir para o fundo</strong> — aparece quando há mais página abaixo e leva-te suavemente ao final da página.",
    ]},
  ]},
  it: { heading: "11. Controlli rapidi flottanti", blocks: [
    { p: "Una piccola scheda flottante resta fissata sul bordo destro dello schermo, così non devi mai tornare in cima." },
    { ul: [
      "<strong>Riproduci / Pausa</strong> — avvia o ferma il brano corrente da qualsiasi punto della pagina. È disattivato se nessun brano è selezionato.",
      "<strong>In riproduzione</strong> — il titolo del brano corrente è mostrato sulla scheda.",
      "<strong>Comprimi tutte le cartelle</strong> — chiude tutte le cartelle aperte con un tocco. È disattivato se nessuna è aperta. Lo stesso pulsante è nella playlist.",
      "<strong>Torna su</strong> — compare quando scorri verso il basso e ti riporta dolcemente all'inizio della pagina.",
      "<strong>Vai in fondo</strong> — compare quando resta più pagina sotto e ti porta dolcemente alla fine della pagina.",
    ]},
  ]},
  de: { heading: "11. Schwebende Schnellsteuerung", blocks: [
    { p: "Eine kleine schwebende Leiste bleibt am rechten Bildschirmrand, damit du nie nach oben scrollen musst." },
    { ul: [
      "<strong>Wiedergabe / Pause</strong> — startet oder stoppt den aktuellen Titel von überall auf der Seite. Ausgegraut, wenn kein Titel gewählt ist.",
      "<strong>Aktueller Titel</strong> — der Name des laufenden Titels wird auf der Leiste angezeigt.",
      "<strong>Alle Ordner einklappen</strong> — schließt alle offenen Ordner mit einem Tippen. Ausgegraut, wenn kein Ordner offen ist. Die gleiche Schaltfläche gibt es in der Playlist.",
      "<strong>Nach oben</strong> — erscheint beim Scrollen und bringt dich sanft zum Seitenanfang zurück.",
      "<strong>Nach unten</strong> — erscheint, wenn weiter unten noch Seite übrig ist, und bringt dich sanft ans Seitenende.",
    ]},
  ]},
  fr: { heading: "11. Commandes rapides flottantes", blocks: [
    { p: "Un petit onglet flottant reste fixé au bord droit de l'écran pour ne jamais devoir remonter en haut." },
    { ul: [
      "<strong>Lecture / Pause</strong> — démarre ou arrête le morceau en cours depuis n'importe où sur la page. Désactivé si aucun morceau n'est sélectionné.",
      "<strong>En lecture</strong> — le titre du morceau en cours s'affiche sur l'onglet.",
      "<strong>Replier tous les dossiers</strong> — ferme tous les dossiers ouverts en un geste. Désactivé si aucun n'est ouvert. Le même bouton existe dans la playlist.",
      "<strong>Retour en haut</strong> — apparaît dès que vous faites défiler et vous ramène doucement en haut de la page.",
      "<strong>Aller en bas</strong> — apparaît lorsqu'il reste de la page en dessous et vous emmène doucement en bas de la page.",
    ]},
  ]},
  zh: { heading: "11. 悬浮快捷控件", blocks: [
    { p: "屏幕右侧固定着一个小型悬浮标签，让你无需滚回页面顶部。" },
    { ul: [
      "<strong>播放 / 暂停</strong> — 在页面任何位置控制当前歌曲。未选中歌曲时按钮为灰色。",
      "<strong>正在播放</strong> — 标签上显示当前歌曲的标题。",
      "<strong>收起所有文件夹</strong> — 一键关闭所有已展开的文件夹。没有展开的文件夹时按钮为灰色。播放列表区域也有同样的按钮。",
      "<strong>返回顶部</strong> — 向下滚动后出现，平滑地回到页面顶部。",
      "<strong>跳到底部</strong> — 当页面下方还有内容时出现，平滑地跳到页面末尾。",
    ]},
  ]},
  yue: { heading: "11. 浮動快捷控制", blocks: [
    { p: "螢幕右邊會固定住一個細細嘅浮動標籤，唔使再碌返上頂。" },
    { ul: [
      "<strong>播放 / 暫停</strong> — 喺頁面任何位置控制而家首歌。冇揀歌嘅時候會變灰。",
      "<strong>正在播放</strong> — 標籤上會顯示而家首歌嘅名。",
      "<strong>收埋所有資料夾</strong> — 一撳就關晒所有打開咗嘅資料夾。冇資料夾打開時會變灰。播放清單嗰度都有同樣嘅掣。",
      "<strong>返回頂部</strong> — 向下碌之後就會出現，平順咁帶你返去頁面頂。",
      "<strong>跳去最底</strong> — 頁面下面仲有嘢嗰陣就會出現，平順咁帶你去到頁面最底。",
    ]},
  ]},
  ja: { heading: "11. フローティング・クイック操作", blocks: [
    { p: "画面の右端に小さなフローティングタブが固定され、上までスクロールし直す必要がありません。" },
    { ul: [
      "<strong>再生 / 一時停止</strong> — ページのどこからでも現在の曲を操作できます。曲が未選択のときは無効になります。",
      "<strong>再生中</strong> — 現在の曲のタイトルがタブに表示されます。",
      "<strong>すべてのフォルダを閉じる</strong> — 開いているフォルダをワンタップで全て閉じます。開いていないときは無効です。同じボタンはプレイリスト側にもあります。",
      "<strong>トップへ戻る</strong> — 下にスクロールすると現れ、ページ先頭までなめらかに戻ります。",
      "<strong>一番下へ</strong> — ページの下にまだ内容があるときに現れ、ページの最後までなめらかに移動します。",
    ]},
  ]},
  ko: { heading: "11. 떠 있는 빠른 조작 탭", blocks: [
    { p: "화면 오른쪽 가장자리에 작은 탭이 고정되어 있어 위로 다시 스크롤할 필요가 없습니다." },
    { ul: [
      "<strong>재생 / 일시정지</strong> — 페이지 어디에서든 현재 곡을 조작합니다. 선택된 곡이 없으면 비활성화됩니다.",
      "<strong>재생 중</strong> — 현재 곡 제목이 탭에 표시됩니다.",
      "<strong>모든 폴더 접기</strong> — 열려 있는 폴더를 한 번에 모두 닫습니다. 열린 폴더가 없으면 비활성화됩니다. 재생목록 영역에도 같은 버튼이 있습니다.",
      "<strong>맨 위로</strong> — 아래로 스크롤하면 나타나며 페이지 맨 위로 부드럽게 이동합니다.",
      "<strong>맨 아래로</strong> — 아래에 페이지가 더 남아 있을 때 나타나며 페이지 끝으로 부드럽게 이동합니다.",
    ]},
  ]},
  hi: { heading: "11. फ़्लोटिंग त्वरित नियंत्रण", blocks: [
    { p: "स्क्रीन के दाहिने किनारे पर एक छोटा फ़्लोटिंग टैब टिका रहता है, ताकि आपको ऊपर वापस स्क्रॉल न करना पड़े।" },
    { ul: [
      "<strong>चलाएँ / रोकें</strong> — पेज पर कहीं से भी मौजूदा गाना चलाएँ या रोकें। कोई गाना चुना न हो तो यह निष्क्रिय रहता है।",
      "<strong>अभी चल रहा है</strong> — मौजूदा गाने का नाम टैब पर दिखता है।",
      "<strong>सभी फ़ोल्डर बंद करें</strong> — एक टैप में सभी खुले फ़ोल्डर बंद कर देता है। कोई फ़ोल्डर खुला न हो तो निष्क्रिय रहता है। यही बटन प्लेलिस्ट में भी है।",
      "<strong>ऊपर जाएँ</strong> — नीचे स्क्रॉल करते ही दिखता है और आपको आसानी से पेज के शीर्ष पर ले जाता है।",
      "<strong>नीचे जाएँ</strong> — पेज के नीचे और सामग्री होने पर दिखता है और आपको आसानी से पेज के अंत तक ले जाता है।",
    ]},
  ]},
  ar: { heading: "11. أدوات التحكم السريعة العائمة", blocks: [
    { p: "يبقى شريط عائم صغير مثبتًا على الحافة اليمنى من الشاشة حتى لا تضطر للعودة إلى الأعلى." },
    { ul: [
      "<strong>تشغيل / إيقاف مؤقت</strong> — تحكّم في الأغنية الحالية من أي مكان في الصفحة. يكون معطلاً إذا لم تُحدَّد أغنية.",
      "<strong>قيد التشغيل</strong> — يظهر عنوان الأغنية الحالية على الشريط.",
      "<strong>طيّ كل المجلدات</strong> — يغلق كل المجلدات المفتوحة بلمسة واحدة. يكون معطلاً إذا لم يكن هناك مجلد مفتوح. الزر نفسه موجود في قائمة التشغيل.",
      "<strong>العودة إلى الأعلى</strong> — يظهر عند التمرير للأسفل ويعيدك بسلاسة إلى أعلى الصفحة.",
      "<strong>الانتقال إلى الأسفل</strong> — يظهر عند وجود المزيد من الصفحة بالأسفل وينقلك بسلاسة إلى نهاية الصفحة.",
    ]},
  ]},
  ms: { heading: "11. Kawalan Pantas Terapung", blocks: [
    { p: "Tab terapung kecil kekal di tepi kanan skrin supaya anda tidak perlu menatal semula ke atas." },
    { ul: [
      "<strong>Main / Jeda</strong> — mula atau hentikan lagu semasa dari mana-mana pada halaman. Ia dimatikan jika tiada lagu dipilih.",
      "<strong>Sedang dimainkan</strong> — tajuk lagu semasa dipaparkan pada tab.",
      "<strong>Tutup semua folder</strong> — menutup semua folder terbuka dengan satu ketikan. Dimatikan jika tiada folder terbuka. Butang sama ada dalam senarai main.",
      "<strong>Kembali ke atas</strong> — muncul apabila anda menatal ke bawah dan membawa anda lancar ke atas halaman.",
      "<strong>Pergi ke bawah</strong> — muncul apabila masih ada halaman di bawah dan membawa anda lancar ke penghujung halaman.",
    ]},
  ]},
  id: { heading: "11. Kontrol Cepat Mengambang", blocks: [
    { p: "Tab kecil mengambang tetap menempel di tepi kanan layar sehingga Anda tak perlu menggulir kembali ke atas." },
    { ul: [
      "<strong>Putar / Jeda</strong> — mulai atau hentikan lagu saat ini dari mana saja di halaman. Nonaktif bila tidak ada lagu terpilih.",
      "<strong>Sedang diputar</strong> — judul lagu saat ini ditampilkan pada tab.",
      "<strong>Tutup semua folder</strong> — menutup semua folder terbuka dengan sekali ketuk. Nonaktif bila tidak ada folder terbuka. Tombol yang sama ada di daftar putar.",
      "<strong>Kembali ke atas</strong> — muncul saat Anda menggulir ke bawah dan membawa Anda mulus ke bagian atas halaman.",
      "<strong>Pergi ke bawah</strong> — muncul saat masih ada halaman di bawah dan membawa Anda mulus ke bagian bawah halaman.",
    ]},
  ]},
  vi: { heading: "11. Bảng điều khiển nhanh nổi", blocks: [
    { p: "Một thẻ nhỏ luôn nổi ở mép phải màn hình để bạn không phải cuộn ngược lên đầu trang." },
    { ul: [
      "<strong>Phát / Tạm dừng</strong> — điều khiển bài hát hiện tại từ bất kỳ đâu trên trang. Bị mờ khi chưa chọn bài nào.",
      "<strong>Đang phát</strong> — tên bài hát hiện tại hiển thị trên thẻ.",
      "<strong>Thu gọn tất cả thư mục</strong> — đóng mọi thư mục đang mở chỉ với một chạm. Bị mờ khi không có thư mục nào mở. Nút này cũng có trong danh sách phát.",
      "<strong>Về đầu trang</strong> — xuất hiện khi bạn cuộn xuống và đưa bạn mượt mà trở lại đầu trang.",
      "<strong>Về cuối trang</strong> — xuất hiện khi còn nội dung phía dưới và đưa bạn mượt mà đến cuối trang.",
    ]},
  ]},
  th: { heading: "11. แถบควบคุมด่วนแบบลอย", blocks: [
    { p: "แถบลอยขนาดเล็กติดอยู่ที่ขอบขวาของหน้าจอ ทำให้คุณไม่ต้องเลื่อนกลับขึ้นไปด้านบน" },
    { ul: [
      "<strong>เล่น / หยุดชั่วคราว</strong> — ควบคุมเพลงปัจจุบันจากตำแหน่งใดก็ได้ในหน้า จะเป็นสีจางเมื่อยังไม่ได้เลือกเพลง",
      "<strong>กำลังเล่น</strong> — ชื่อเพลงปัจจุบันจะแสดงบนแถบ",
      "<strong>ยุบทุกโฟลเดอร์</strong> — ปิดโฟลเดอร์ที่เปิดอยู่ทั้งหมดในครั้งเดียว จะเป็นสีจางเมื่อไม่มีโฟลเดอร์เปิดอยู่ ปุ่มเดียวกันนี้มีในส่วนเพลย์ลิสต์ด้วย",
      "<strong>กลับขึ้นด้านบน</strong> — ปรากฏเมื่อคุณเลื่อนลง และพากลับขึ้นสู่ด้านบนของหน้าอย่างนุ่มนวล",
      "<strong>ลงด้านล่าง</strong> — ปรากฏเมื่อมีหน้าเหลืออยู่ด้านล่าง และพาคุณไปสุดหน้าอย่างนุ่มนวล",
    ]},
  ]},
};

const SONG_LOCKS: Record<LangCode, ManualSection> = {
  en: { heading: "11. Song Locks", blocks: [
    { p: "Every song has two small lock icons in its controls, so you can protect your tracklist exactly as you created it." },
    { ul: [
      "<strong>Deletion Lock (padlock)</strong> — the song cannot be deleted; its delete button is greyed out while the lock is on.",
      "<strong>Immutable Lock (shield)</strong> — the strongest protection: the song cannot be deleted, moved up or down, or moved to another folder, and no other song can be pushed past its position.",
      "<strong>How they work together</strong> — while the Immutable Lock is on, the Deletion Lock button is disabled. Turn the Immutable Lock off first if you want to change the Deletion Lock.",
      "<strong>Sorting</strong> — when you sort the playlist A–Z or Z–A, Immutable-Locked songs keep their exact position, and only the unlocked songs between them are rearranged.",
      "<strong>Folders</strong> — a folder containing an Immutable-Locked song cannot be deleted until you unlock that song.",
      "<strong>Saving</strong> — both locks are stored in this browser and inside saved playlist files, so they stay on when you load the playlist on another device or in another browser.",
      "<strong>Folder locks</strong> — folders have the same two locks. A Deletion-Locked folder cannot be deleted; an Immutable-Locked folder cannot be deleted, renamed or moved, and keeps its place when folders are sorted. On phones, folder buttons sit on their own row above the folder name.",
    ]},
  ]},
  es: { heading: "11. Bloqueos de canciones", blocks: [
    { p: "Cada canción tiene dos pequeños iconos de candado en sus controles, para que puedas proteger tu lista tal como la creaste." },
    { ul: [
      "<strong>Bloqueo de eliminación (candado)</strong> — la canción no se puede borrar; su botón de eliminar queda desactivado mientras el bloqueo esté activo.",
      "<strong>Bloqueo inmutable (escudo)</strong> — la protección más fuerte: la canción no se puede borrar, mover arriba o abajo, ni pasar a otra carpeta, y ninguna otra canción puede colocarse delante de su posición.",
      "<strong>Cómo funcionan juntos</strong> — con el Bloqueo inmutable activado, el botón de Bloqueo de eliminación queda desactivado. Desactiva primero el Bloqueo inmutable si quieres cambiar el Bloqueo de eliminación.",
      "<strong>Ordenación</strong> — al ordenar la lista de la A a la Z o de la Z a la A, las canciones con Bloqueo inmutable conservan su posición exacta y solo se reordenan las canciones desbloqueadas entre ellas.",
      "<strong>Carpetas</strong> — una carpeta que contenga una canción con Bloqueo inmutable no se puede eliminar hasta que desbloquees esa canción.",
      "<strong>Guardado</strong> — ambos bloqueos se guardan en este navegador y dentro de los archivos de playlist, por lo que siguen activos al cargar la lista en otro dispositivo o navegador.",
      "<strong>Bloqueos de carpetas</strong> — las carpetas tienen los mismos dos bloqueos. Una carpeta con Bloqueo de eliminación no se puede borrar; una con Bloqueo inmutable no se puede borrar, renombrar ni mover, y conserva su lugar al ordenar. En teléfonos, los botones de la carpeta están en una fila sobre su nombre.",
    ]},
  ]},
  pt: { heading: "11. Bloqueios de músicas", blocks: [
    { p: "Cada música tem dois pequenos ícones de cadeado nos seus controlos, para poderes proteger a tua lista exatamente como a criaste." },
    { ul: [
      "<strong>Bloqueio de eliminação (cadeado)</strong> — a música não pode ser apagada; o botão de apagar fica inativo enquanto o bloqueio estiver ativado.",
      "<strong>Bloqueio imutável (escudo)</strong> — a proteção mais forte: a música não pode ser apagada, movida para cima ou para baixo, nem passada para outra pasta, e nenhuma outra música pode ficar à frente da sua posição.",
      "<strong>Como funcionam em conjunto</strong> — com o Bloqueio imutável ativado, o botão do Bloqueio de eliminação fica inativo. Desativa primeiro o Bloqueio imutável se quiseres alterar o Bloqueio de eliminação.",
      "<strong>Ordenação</strong> — ao ordenar a lista de A a Z ou de Z a A, as músicas com Bloqueio imutável mantêm a sua posição exata e apenas as músicas desbloqueadas entre elas são reordenadas.",
      "<strong>Pastas</strong> — uma pasta que contenha uma música com Bloqueio imutável não pode ser eliminada até desbloqueares essa música.",
      "<strong>Gravação</strong> — ambos os bloqueios são guardados neste navegador e nos ficheiros de playlist, por isso continuam ativos ao carregares a lista noutro dispositivo ou navegador.",
      "<strong>Bloqueios de pastas</strong> — as pastas têm os mesmos dois bloqueios. Uma pasta com Bloqueio de eliminação não pode ser apagada; uma com Bloqueio imutável não pode ser apagada, renomeada nem movida, e mantém o lugar ao ordenar. Nos telemóveis, os botões ficam numa linha acima do nome.",
    ]},
  ]},
  it: { heading: "11. Blocchi dei brani", blocks: [
    { p: "Ogni brano ha due piccole icone a lucchetto nei suoi controlli, così puoi proteggere la tua tracklist esattamente come l'hai creata." },
    { ul: [
      "<strong>Blocco di eliminazione (lucchetto)</strong> — il brano non può essere eliminato; il pulsante di eliminazione è disabilitato finché il blocco è attivo.",
      "<strong>Blocco immutabile (scudo)</strong> — la protezione più forte: il brano non può essere eliminato, spostato su o giù, né trasferito in un'altra cartella, e nessun altro brano può essere collocato prima della sua posizione.",
      "<strong>Come funzionano insieme</strong> — con il Blocco immutabile attivo, il pulsante del Blocco di eliminazione è disabilitato. Disattiva prima il Blocco immutabile se vuoi modificare il Blocco di eliminazione.",
      "<strong>Ordinamento</strong> — quando ordini la playlist dalla A alla Z o dalla Z alla A, i brani con Blocco immutabile mantengono la loro posizione esatta e vengono riordinati solo i brani sbloccati tra essi.",
      "<strong>Cartelle</strong> — una cartella che contiene un brano con Blocco immutabile non può essere eliminata finché non sblocchi quel brano.",
      "<strong>Salvataggio</strong> — entrambi i blocchi vengono salvati in questo browser e nei file della playlist, quindi restano attivi quando carichi la playlist su un altro dispositivo o browser.",
      "<strong>Blocchi delle cartelle</strong> — le cartelle hanno gli stessi due blocchi. Una cartella con Blocco eliminazione non può essere eliminata; una con Blocco immutabile non può essere eliminata, rinominata o spostata e mantiene il suo posto nell'ordinamento. Sui telefoni i pulsanti stanno su una riga sopra il nome.",
    ]},
  ]},
  de: { heading: "11. Titelsperren", blocks: [
    { p: "Jeder Titel hat in seinen Steuerelementen zwei kleine Schloss-Symbole, damit du deine Titelliste genau so schützen kannst, wie du sie erstellt hast." },
    { ul: [
      "<strong>Löschen-Sperre (Schloss)</strong> — der Titel kann nicht gelöscht werden; seine Löschen-Schaltfläche ist ausgegraut, solange die Sperre aktiv ist.",
      "<strong>Unveränderlich-Sperre (Schild)</strong> — der stärkste Schutz: der Titel kann weder gelöscht, noch nach oben oder unten verschoben, noch in einen anderen Ordner gelegt werden, und kein anderer Titel kann an seiner Position vorbeigeschoben werden.",
      "<strong>Zusammenspiel</strong> — solange die Unveränderlich-Sperre aktiv ist, ist die Löschen-Sperre deaktiviert. Deaktiviere zuerst die Unveränderlich-Sperre, wenn du die Löschen-Sperre ändern möchtest.",
      "<strong>Sortierung</strong> — beim Sortieren der Playlist von A–Z oder Z–A behalten Titel mit Unveränderlich-Sperre ihre exakte Position, und nur die entsperrten Titel dazwischen werden umgeordnet.",
      "<strong>Ordner</strong> — ein Ordner mit einem Titel mit Unveränderlich-Sperre kann erst gelöscht werden, nachdem du den Titel entsperrt hast.",
      "<strong>Speichern</strong> — beide Sperren werden in diesem Browser und in gespeicherten Playlist-Dateien abgelegt und bleiben beim Laden der Playlist auf einem anderen Gerät oder Browser aktiv.",
      "<strong>Ordnersperren</strong> — Ordner haben dieselben zwei Sperren. Ein Ordner mit Löschsperre kann nicht gelöscht werden; ein Ordner mit Unveränderlich-Sperre kann weder gelöscht, umbenannt noch verschoben werden und behält beim Sortieren seinen Platz. Auf Handys stehen die Ordner-Schaltflächen in einer eigenen Zeile über dem Namen.",
    ]},
  ]},
  fr: { heading: "11. Verrous des morceaux", blocks: [
    { p: "Chaque morceau possède deux petites icônes de cadenas dans ses commandes, pour que vous puissiez protéger votre liste exactement comme vous l'avez créée." },
    { ul: [
      "<strong>Verrou de suppression (cadenas)</strong> — le morceau ne peut pas être supprimé ; son bouton de suppression est grisé tant que le verrou est actif.",
      "<strong>Verrou immuable (bouclier)</strong> — la protection la plus forte : le morceau ne peut être ni supprimé, ni déplacé vers le haut ou le bas, ni transféré dans un autre dossier, et aucun autre morceau ne peut se glisser devant sa position.",
      "<strong>Comment ils fonctionnent ensemble</strong> — tant que le Verrou immuable est actif, le bouton du Verrou de suppression est désactivé. Désactivez d'abord le Verrou immuable si vous souhaitez modifier le Verrou de suppression.",
      "<strong>Tri</strong> — lorsque vous triez la playlist de A à Z ou de Z à A, les morceaux munis du Verrou immuable conservent leur position exacte, et seuls les morceaux déverrouillés situés entre eux sont réordonnés.",
      "<strong>Dossiers</strong> — un dossier contenant un morceau protégé par le Verrou immuable ne peut pas être supprimé tant que vous n'avez pas déverrouillé ce morceau.",
      "<strong>Enregistrement</strong> — les deux verrous sont conservés dans ce navigateur et dans les fichiers de playlist enregistrés, et restent donc actifs lorsque vous chargez la playlist sur un autre appareil ou navigateur.",
      "<strong>Verrous de dossiers</strong> — les dossiers ont les deux mêmes verrous. Un dossier avec Verrou de suppression ne peut pas être supprimé ; un dossier avec Verrou immuable ne peut être ni supprimé, ni renommé, ni déplacé, et garde sa place lors du tri. Sur téléphone, les boutons sont sur une ligne au-dessus du nom.",
    ]},
  ]},
  zh: { heading: "11. 歌曲锁定", blocks: [
    { p: "每首歌曲的控制图标中都有两个小锁图标，让你可以按照自己创作时的顺序完整保护歌单。" },
    { ul: [
      "<strong>删除锁（挂锁）</strong> — 歌曲无法删除；锁定期间，其删除按钮会变灰。",
      "<strong>不可变锁（盾牌）</strong> — 最强的保护：歌曲无法删除、无法上移或下移、无法移动到其他文件夹，其他歌曲也不能越过它的位置。",
      "<strong>两者如何配合</strong> — 不可变锁开启时，删除锁按钮会被禁用。如需更改删除锁，请先关闭不可变锁。",
      "<strong>排序</strong> — 将歌单按 A–Z 或 Z–A 排序时，带不可变锁的歌曲保持原位，只重新排列它们之间未锁定的歌曲。",
      "<strong>文件夹</strong> — 含有不可变锁歌曲的文件夹，需先解锁该歌曲后才能删除。",
      "<strong>保存</strong> — 两种锁都会保存在本浏览器和歌单文件中，在其他设备或浏览器上加载歌单时仍然生效。",
      "<strong>文件夹锁</strong> — 文件夹也有同样的两种锁。开启删除锁的文件夹无法删除；开启不可变锁的文件夹无法删除、重命名或移动，排序时也保持原位。在手机上，文件夹按钮位于名称上方的单独一行。",
    ]},
  ]},
  yue: { heading: "11. 歌曲鎖定", blocks: [
    { p: "每首歌嘅控制圖示度都有兩個小鎖圖示，令你可以完全照自己創作嘅次序保護歌單。" },
    { ul: [
      "<strong>刪除鎖（鎖頭）</strong> —首歌唔可以刪除；鎖住期間，佢個刪除掣會變灰。",
      "<strong>不可變鎖（盾牌）</strong> —最強保護：首歌唔可以刪除、唔可以上移或者下移、亦唔可以搬去第個資料夾，其他歌亦唔可以越過佢嘅位置。",
      "<strong>兩者點樣一齊用</strong> —不可變鎖開咗之後，刪除鎖掣會停用。想改刪除鎖，請先關閉不可變鎖。",
      "<strong>排序</strong> —將歌單按 A–Z 或者 Z–A 排序嗰陣，有不可變鎖嘅歌會維持原位，只會重新排列佢哋之間未鎖嘅歌。",
      "<strong>資料夾</strong> —有不可變鎖歌曲嘅資料夾，要先解鎖嗰首歌先可以刪除。",
      "<strong>儲存</strong> —兩種鎖都會儲存喺呢個瀏覽器同歌單檔案入面，喺其他裝置或者瀏覽器載入歌單嗰陣依然生效。",
      "<strong>資料夾鎖</strong> — 資料夾都有同樣兩種鎖。開咗刪除鎖嘅資料夾唔可以刪除；開咗不可變鎖嘅資料夾唔可以刪除、改名或者移動，排序時都會保持原位。喺手機上，資料夾按鈕會喺名稱上面獨立一行。",
    ]},
  ]},
  ja: { heading: "11. 曲のロック", blocks: [
    { p: "すべての曲のコントロールには小さな鍵アイコンが2つあり、作った順序のままトラックリストを保護できます。" },
    { ul: [
      "<strong>削除ロック（鍵）</strong> — 曲を削除できなくなります。ロック中は削除ボタンが灰色になります。",
      "<strong>不変ロック（盾）</strong> — 最も強い保護：曲を削除・上下移動・別のフォルダへの移動がすべてできなくなり、他の曲もその位置を越えて移動できません。",
      "<strong>両者の関係</strong> — 不変ロックが有効な間、削除ロックのボタンは無効になります。削除ロックを変更したい場合は、先に不変ロックを解除してください。",
      "<strong>並べ替え</strong> — プレイリストをA–ZまたはZ–Aで並べ替えても、不変ロックされた曲は正確な位置を保ち、その間のロックされていない曲だけが並べ替えられます。",
      "<strong>フォルダ</strong> — 不変ロックされた曲が入っているフォルダは、その曲のロックを解除するまで削除できません。",
      "<strong>保存</strong> — どちらのロックもこのブラウザーと保存したプレイリストファイルに記録されるため、別の端末やブラウザーで読み込んでも維持されます。",
      "<strong>フォルダのロック</strong> — フォルダにも同じ2種類のロックがあります。削除ロック中のフォルダは削除できず、不変ロック中のフォルダは削除・名前変更・移動ができず、並べ替えでも位置が変わりません。スマホではフォルダのボタンが名前の上の行に表示されます。",
    ]},
  ]},
  ko: { heading: "11. 곡 잠금", blocks: [
    { p: "모든 곡의 컨트롤에는 작은 잠금 아이콘이 두 개 있어, 만든 순서 그대로 트랙 목록을 보호할 수 있습니다." },
    { ul: [
      "<strong>삭제 잠금 (자물쇠)</strong> — 곡을 삭제할 수 없습니다. 잠금 중에는 삭제 버튼이 회색으로 비활성화됩니다.",
      "<strong>고정 잠금 (방패)</strong> — 가장 강력한 보호: 곡을 삭제하거나 위아래로 이동하거나 다른 폴더로 옮길 수 없고, 다른 곡도 그 위치를 넘어 이동할 수 없습니다.",
      "<strong>두 잠금의 관계</strong> — 고정 잠금이 켜져 있는 동안 삭제 잠금 버튼은 비활성화됩니다. 삭제 잠금을 바꾸려면 먼저 고정 잠금을 해제하세요.",
      "<strong>정렬</strong> — 재생목록을 A–Z 또는 Z–A로 정렬할 때 고정 잠금된 곡은 정확한 위치를 유지하고, 그 사이의 잠금 해제된 곡만 다시 정렬됩니다.",
      "<strong>폴더</strong> — 고정 잠금된 곡이 들어 있는 폴더는 해당 곡의 잠금을 해제하기 전까지 삭제할 수 없습니다.",
      "<strong>저장</strong> — 두 잠금 모두 이 브라우저와 저장된 재생목록 파일에 함께 저장되므로, 다른 기기나 브라우저에서 불러와도 유지됩니다.",
      "<strong>폴더 잠금</strong> — 폴더에도 같은 두 가지 잠금이 있습니다. 삭제 잠금 폴더는 삭제할 수 없고, 고정 잠금 폴더는 삭제·이름 변경·이동이 불가하며 정렬 시에도 위치가 유지됩니다. 휴대폰에서는 폴더 버튼이 이름 위의 별도 줄에 표시됩니다.",
    ]},
  ]},
  hi: { heading: "11. गाना लॉक", blocks: [
    { p: "हर गाने के नियंत्रणों में दो छोटे ताले के आइकन होते हैं, ताकि आप अपनी गाना सूची को बिल्कुल वैसे ही सुरक्षित रख सकें जैसे आपने उसे बनाया था।" },
    { ul: [
      "<strong>हटाने का लॉक (ताला)</strong> — गाना हटाया नहीं जा सकता; लॉक चालू होने पर उसका हटाने वाला बटन धूसर हो जाता है।",
      "<strong>अपरिवर्तनीय लॉक (कवच)</strong> — सबसे मज़बूत सुरक्षा: गाना न हटाया जा सकता है, न ऊपर-नीचे ले जाया जा सकता है, न किसी दूसरे फ़ोल्डर में रखा जा सकता है, और कोई दूसरा गाना उसकी जगह से आगे नहीं आ सकता।",
      "<strong>दोनों कैसे साथ काम करते हैं</strong> — अपरिवर्तनीय लॉक चालू होने पर हटाने के लॉक का बटन अक्षम रहता है। हटाने का लॉक बदलने के लिए पहले अपरिवर्तनीय लॉक बंद करें।",
      "<strong>क्रमबद्ध करना</strong> — प्लेलिस्ट को A–Z या Z–A में क्रमबद्ध करते समय अपरिवर्तनीय लॉक वाले गाने अपनी सटीक जगह पर रहते हैं, और उनके बीच के अनलॉक गाने ही दोबारा क्रमबद्ध होते हैं।",
      "<strong>फ़ोल्डर</strong> — अपरिवर्तनीय लॉक वाले गाने वाला फ़ोल्डर तब तक नहीं हटाया जा सकता जब तक आप उस गाने को अनलॉक न करें।",
      "<strong>सहेजना</strong> — दोनों लॉक इस ब्राउज़र और सहेजी गई प्लेलिस्ट फ़ाइल में सुरक्षित रहते हैं, इसलिए दूसरे डिवाइस या ब्राउज़र में प्लेलिस्ट लोड करने पर भी चालू रहते हैं।",
      "<strong>फ़ोल्डर लॉक</strong> — फ़ोल्डरों में भी यही दो लॉक हैं। डिलीशन लॉक वाला फ़ोल्डर हटाया नहीं जा सकता; अपरिवर्तनीय लॉक वाला फ़ोल्डर हटाया, नाम बदला या खिसकाया नहीं जा सकता और छँटाई में अपनी जगह रखता है। फ़ोन पर फ़ोल्डर के बटन नाम के ऊपर अलग पंक्ति में होते हैं।",
    ]},
  ]},
  ar: { heading: "11. أقفال الأغاني", blocks: [
    { p: "لكل أغنية أيقونتا قفل صغيرتان في أدوات التحكم، حتى تتمكن من حماية قائمتك كما أنشأتها تمامًا." },
    { ul: [
      "<strong>قفل الحذف (قفل)</strong> — لا يمكن حذف الأغنية؛ يتعذر زر الحذف الخاص بها طوال فترة تفعيل القفل.",
      "<strong>القفل الثابت (درع)</strong> — الحماية الأقوى: لا يمكن حذف الأغنية أو تحريكها لأعلى أو لأسفل أو نقلها إلى مجلد آخر، ولا يمكن لأي أغنية أخرى تجاوز موقعها.",
      "<strong>كيف يعملان معًا</strong> — أثناء تفعيل القفل الثابت، يكون زر قفل الحذف معطلًا. أوقف القفل الثابت أولًا إذا أردت تغيير قفل الحذف.",
      "<strong>الفرز</strong> — عند فرز قائمة التشغيل من أ إلى ي أو من ي إلى أ، تحتفظ الأغنيات المقفلة بالقفل الثابت بموقعها الدقيق، ويُعاد ترتيب الأغنيات غير المقفلة الواقعة بينها فقط.",
      "<strong>المجلدات</strong> — لا يمكن حذف مجلد يحتوي على أغنية مقفلة بالقفل الثابت حتى تلغي قفل تلك الأغنية.",
      "<strong>الحفظ</strong> — يُحفظ كلا القفلين في هذا المتصفح وفي ملفات قائمة التشغيل، فيبقيان مفعّلين عند تحميل القائمة على جهاز أو متصفح آخر.",
      "<strong>أقفال المجلدات</strong> — للمجلدات القفلان نفسهما. لا يمكن حذف مجلد عليه قفل الحذف؛ والمجلد ذو القفل الثابت لا يمكن حذفه أو إعادة تسميته أو نقله، ويحتفظ بمكانه عند الفرز. على الهاتف تظهر أزرار المجلد في صف فوق اسمه.",
    ]},
  ]},
  ms: { heading: "11. Kunci Lagu", blocks: [
    { p: "Setiap lagu mempunyai dua ikon kunci kecil dalam kawalannya, supaya anda boleh melindungi senarai anda tepat seperti yang anda ciptakan." },
    { ul: [
      "<strong>Kunci Padam (gembok)</strong> — lagu tidak boleh dipadam; butang padamnya dilumpuhkan selagi kunci aktif.",
      "<strong>Kunci Kekal (perisai)</strong> — perlindungan paling kuat: lagu tidak boleh dipadam, digerak ke atas atau ke bawah, atau dipindah ke folder lain, dan tiada lagu lain boleh melepasi kedudukannya.",
      "<strong>Cara kedua-duanya berfungsi</strong> — selagi Kunci Kekal aktif, butang Kunci Padam dilumpuhkan. Matikan Kunci Kekal dahulu jika anda mahu menukar Kunci Padam.",
      "<strong>Pengisihan</strong> — apabila senarai diisih A–Z atau Z–A, lagu dengan Kunci Kekal kekal di kedudukan tepatnya, dan hanya lagu tidak berkunci di antaranya disusun semula.",
      "<strong>Folder</strong> — folder yang mengandungi lagu berkunci Kunci Kekal tidak boleh dipadam sehingga anda membuka kunci lagu tersebut.",
      "<strong>Penyimpanan</strong> — kedua-dua kunci disimpan dalam pelayar ini dan dalam fail senarai main yang disimpan, jadi ia kekal aktif apabila senarai dimuatkan pada peranti atau pelayar lain.",
      "<strong>Kunci folder</strong> — folder mempunyai dua kunci yang sama. Folder dengan Kunci Padam tidak boleh dipadam; folder dengan Kunci Kekal tidak boleh dipadam, dinamakan semula atau dialih, dan kekal di tempatnya semasa disusun. Pada telefon, butang folder berada di baris atas nama folder.",
    ]},
  ]},
  id: { heading: "11. Kunci Lagu", blocks: [
    { p: "Setiap lagu memiliki dua ikon kunci kecil di kontrolnya, sehingga Anda dapat melindungi daftar Anda persis seperti saat Anda membuatnya." },
    { ul: [
      "<strong>Kunci Hapus (gembok)</strong> — lagu tidak dapat dihapus; tombol hapusnya dinonaktifkan selama kunci aktif.",
      "<strong>Kunci Permanen (perisai)</strong> — perlindungan terkuat: lagu tidak dapat dihapus, dinaikkan atau diturunkan, atau dipindah ke folder lain, dan lagu lain tidak dapat melewati posisinya.",
      "<strong>Cara keduanya bekerja</strong> — selama Kunci Permanen aktif, tombol Kunci Hapus dinonaktifkan. Matikan Kunci Permanen terlebih dahulu jika ingin mengubah Kunci Hapus.",
      "<strong>Pengurutan</strong> — saat daftar diurutkan A–Z atau Z–A, lagu dengan Kunci Permanen mempertahankan posisi tepatnya, dan hanya lagu tak terkunci di antaranya yang diurutkan ulang.",
      "<strong>Folder</strong> — folder yang berisi lagu dengan Kunci Permanen tidak dapat dihapus sampai Anda membuka kunci lagu tersebut.",
      "<strong>Penyimpanan</strong> — kedua kunci disimpan di peramban ini dan di dalam berkas daftar putar, sehingga tetap aktif saat daftar dimuat di perangkat atau peramban lain.",
      "<strong>Kunci folder</strong> — folder memiliki dua kunci yang sama. Folder dengan Kunci Hapus tidak dapat dihapus; folder dengan Kunci Permanen tidak dapat dihapus, diganti nama, atau dipindah, dan tetap di tempatnya saat diurutkan. Di ponsel, tombol folder berada di baris atas nama folder.",
    ]},
  ]},
  vi: { heading: "11. Khóa bài hát", blocks: [
    { p: "Mỗi bài hát có hai biểu tượng khóa nhỏ trong các nút điều khiển, để bạn có thể bảo vệ danh sách của mình đúng như lúc bạn tạo ra nó." },
    { ul: [
      "<strong>Khóa xóa (ổ khóa)</strong> — bài hát không thể bị xóa; nút xóa của nó bị mờ đi trong khi khóa đang bật.",
      "<strong>Bảo vệ bất biến (khiên)</strong> — bảo vệ mạnh nhất: bài hát không thể bị xóa, di chuyển lên hoặc xuống, hay chuyển sang thư mục khác, và không bài hát nào có thể vượt qua vị trí của nó.",
      "<strong>Chúng phối hợp thế nào</strong> — khi Bảo vệ bất biến đang bật, nút Khóa xóa bị vô hiệu. Hãy tắt Bảo vệ bất biến trước nếu bạn muốn thay đổi Khóa xóa.",
      "<strong>Sắp xếp</strong> — khi sắp xếp danh sách theo A–Z hoặc Z–A, các bài hát có Bảo vệ bất biến giữ nguyên vị trí chính xác, và chỉ các bài chưa khóa ở giữa chúng được sắp xếp lại.",
      "<strong>Thư mục</strong> — thư mục có bài hát được Bảo vệ bất biến không thể xóa cho đến khi bạn mở khóa bài hát đó.",
      "<strong>Lưu</strong> — cả hai khóa đều được lưu trong trình duyệt này và trong tệp danh sách đã lưu, nên chúng vẫn có hiệu lực khi bạn mở danh sách trên thiết bị hoặc trình duyệt khác.",
      "<strong>Khóa thư mục</strong> — thư mục cũng có hai khóa giống vậy. Thư mục có Khóa xóa không thể bị xóa; thư mục có Khóa bất biến không thể bị xóa, đổi tên hay di chuyển, và giữ nguyên vị trí khi sắp xếp. Trên điện thoại, các nút của thư mục nằm ở một hàng phía trên tên.",
    ]},
  ]},
  th: { heading: "11. ล็อกเพลง", blocks: [
    { p: "ทุกเพลงมีไอคอนแม่กุญแจเล็กสองอันในส่วนควบคุม เพื่อให้คุณปกป้องรายการเพลงได้ตรงตามที่คุณสร้างไว้" },
    { ul: [
      "<strong>ล็อกการลบ (แม่กุญแจ)</strong> — เพลงจะถูกลบไม่ได้ ปุ่มลบจะเป็นสีจางในระหว่างที่ล็อกเปิดอยู่",
      "<strong>ล็อกถาวร (โล่)</strong> — การป้องกันที่แข็งแรงที่สุด: เพลงจะถูกลบ ย้ายขึ้นหรือลง หรือย้ายไปโฟลเดอร์อื่นไม่ได้ และเพลงอื่นก็ข้ามตำแหน่งของมันไม่ได้",
      "<strong>ทั้งสองทำงานร่วมกันอย่างไร</strong> — ขณะที่ล็อกถาวรเปิดอยู่ ปุ่มล็อกการลบจะถูกปิดใช้งาน หากต้องการเปลี่ยนล็อกการลบ ให้ปิดล็อกถาวรก่อน",
      "<strong>การจัดเรียง</strong> — เมื่อจัดเรียงเพลย์ลิสต์แบบ A–Z หรือ Z–A เพลงที่มีล็อกถาวรจะอยู่ตำแหน่งเดิมเป๊ะ และมีเพียงเพลงที่ยังไม่ล็อกที่อยู่ระหว่างกลางเท่านั้นที่ถูกจัดเรียงใหม่",
      "<strong>โฟลเดอร์</strong> — โฟลเดอร์ที่มีเพลงล็อกถาวรอยู่จะลบไม่ได้จนกว่าคุณจะปลดล็อกเพลงนั้น",
      "<strong>การบันทึก</strong> — ล็อกทั้งสองจะถูกบันทึกไว้ในเบราว์เซอร์นี้และในไฟล์เพลย์ลิสต์ที่บันทึกไว้ จึงยังทำงานอยู่เมื่อคุณเปิดเพลย์ลิสต์บนอุปกรณ์หรือเบราว์เซอร์อื่น",
      "<strong>ล็อกโฟลเดอร์</strong> — โฟลเดอร์มีล็อกสองแบบเหมือนกัน โฟลเดอร์ที่มีล็อกการลบจะลบไม่ได้ ส่วนโฟลเดอร์ที่มีล็อกถาวรจะลบ เปลี่ยนชื่อ หรือย้ายไม่ได้ และคงตำแหน่งเดิมเมื่อจัดเรียง บนโทรศัพท์ ปุ่มของโฟลเดอร์จะอยู่แถวบนเหนือชื่อ",
    ]},
  ]},
};

export function getManual(lang: LangCode): ManualContent {
  const base = MANUAL[lang] ?? en;
  const extra = QUICK_CONTROLS[lang] ?? QUICK_CONTROLS.en;
  const locks = SONG_LOCKS[lang] ?? SONG_LOCKS.en;
  const sections = [...base.sections];
  const aboutIdx = sections.findIndex((s) => /^10\./.test(s.heading));
  if (aboutIdx === -1) return { ...base, sections: [...sections, extra, locks] };
  const [about] = sections.splice(aboutIdx, 1);
  return {
    ...base,
    sections: [
      ...sections,
      { ...extra, heading: extra.heading.replace(/^11\./, "10.") },
      { ...locks, heading: locks.heading.replace(/^11\./, "11.") },
      { ...about, heading: about.heading.replace(/^10\./, "12.") },
    ],
  };
}

export type ManualUI = {
  openManual: string;
  search: string;
  downloadPdf: string;
  noResults: string;
};

const MANUAL_UI: Record<LangCode, ManualUI> = {
  en:  { openManual: "📖 Open User Manual",        search: "Search the manual…",      downloadPdf: "⬇ Download PDF",        noResults: "No matching sections." },
  es:  { openManual: "📖 Abrir manual de usuario",  search: "Buscar en el manual…",    downloadPdf: "⬇ Descargar PDF",       noResults: "Sin coincidencias." },
  pt:  { openManual: "📖 Abrir manual do utilizador", search: "Pesquisar no manual…",  downloadPdf: "⬇ Baixar PDF",          noResults: "Sem resultados." },
  it:  { openManual: "📖 Apri il manuale utente",   search: "Cerca nel manuale…",      downloadPdf: "⬇ Scarica PDF",         noResults: "Nessun risultato." },
  de:  { openManual: "📖 Benutzerhandbuch öffnen",  search: "Im Handbuch suchen…",     downloadPdf: "⬇ PDF herunterladen",   noResults: "Keine passenden Abschnitte." },
  fr:  { openManual: "📖 Ouvrir le manuel",         search: "Rechercher dans le manuel…", downloadPdf: "⬇ Télécharger en PDF", noResults: "Aucun résultat." },
  zh:  { openManual: "📖 打开用户手册",              search: "在手册中搜索…",            downloadPdf: "⬇ 下载 PDF",             noResults: "没有匹配的章节。" },
  yue: { openManual: "📖 打開用戶手冊",              search: "喺手冊度搵…",              downloadPdf: "⬇ 下載 PDF",             noResults: "冇符合嘅章節。" },
  ja:  { openManual: "📖 ユーザーマニュアルを開く",   search: "マニュアル内を検索…",       downloadPdf: "⬇ PDFをダウンロード",     noResults: "該当するセクションがありません。" },
  ko:  { openManual: "📖 사용자 매뉴얼 열기",         search: "매뉴얼 검색…",             downloadPdf: "⬇ PDF 다운로드",         noResults: "일치하는 섹션이 없습니다." },
  hi:  { openManual: "📖 उपयोगकर्ता मैनुअल खोलें",     search: "मैनुअल में खोजें…",          downloadPdf: "⬇ PDF डाउनलोड करें",     noResults: "कोई मेल नहीं मिला।" },
  ar:  { openManual: "📖 فتح دليل المستخدم",         search: "ابحث في الدليل…",          downloadPdf: "⬇ تنزيل PDF",            noResults: "لا توجد نتائج مطابقة." },
  ms:  { openManual: "📖 Buka Manual Pengguna",     search: "Cari dalam manual…",       downloadPdf: "⬇ Muat turun PDF",       noResults: "Tiada hasil yang sepadan." },
  id:  { openManual: "📖 Buka Manual Pengguna",     search: "Cari di manual…",          downloadPdf: "⬇ Unduh PDF",            noResults: "Tidak ada hasil." },
  vi:  { openManual: "📖 Mở hướng dẫn sử dụng",     search: "Tìm trong hướng dẫn…",     downloadPdf: "⬇ Tải PDF",              noResults: "Không tìm thấy mục phù hợp." },
  th:  { openManual: "📖 เปิดคู่มือผู้ใช้",            search: "ค้นหาในคู่มือ…",            downloadPdf: "⬇ ดาวน์โหลด PDF",        noResults: "ไม่พบส่วนที่ตรงกัน" },
};

export function getManualUI(lang: LangCode): ManualUI {
  return MANUAL_UI[lang] ?? MANUAL_UI.en;
}
