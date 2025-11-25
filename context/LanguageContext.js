import React, { createContext, useState } from 'react';

const en = {
  "welcome": "Welcome to Fantasy Adventure",
  "selectLanguage": "Select Language",
  "selectTheme": "Select Theme",
  "startGame": "Start Game",
  "light": "Light",
  "dark": "Dark",
  "english": "English",
  "turkish": "Turkish",
  "gameTitle": "Fantasy Adventure",
  "chapter1": "Chapter 1: The Beginning",
  "paragraph1": "You find yourself standing at the edge of an ancient forest. The trees tower above you, their branches creating a canopy that blocks most of the sunlight. A narrow path winds its way into the darkness ahead.",
  "paragraph2": "As you take your first step, you hear a rustling sound behind you. You turn around, but see nothing. The forest seems to be watching you, waiting for your next move.",
  "paragraph3": "You decide to continue forward, following the path deeper into the forest. The air grows colder, and strange whispers seem to echo between the trees. Something is definitely not right here.",
  "chapter2": "Chapter 2: The Discovery",
  "paragraph4": "After what feels like hours of walking, you stumble upon an ancient stone archway covered in mysterious runes. The symbols glow faintly in the dim light, pulsing with an otherworldly energy.",
  "paragraph5": "As you approach the archway, the runes begin to shimmer more brightly. A voice, ancient and wise, seems to speak directly into your mind, offering you a choice: continue forward or turn back.",
  "paragraph6": "You feel a strange pull towards the archway. Without thinking, you step through. The world around you shifts, and you find yourself in a completely different place - a vast, starlit clearing.",
  "chapter3": "Chapter 3: The Final Challenge",
  "paragraph7": "In the center of the clearing stands a magnificent crystal tower, reaching up towards the stars. Its surface reflects the moonlight in a thousand different colors, creating a breathtaking display.",
  "paragraph8": "A figure emerges from the shadows near the tower - an old wizard with a long beard and eyes that seem to hold the wisdom of ages. He smiles warmly and extends his hand in greeting.",
  "paragraph9": "The wizard explains that you have been chosen to protect this realm from an ancient darkness that threatens to consume everything. Your journey has only just begun, and great adventures await you beyond this clearing.",
  "continue": "Continue",
  "back": "Back",
  "next": "Next"
};

const tr = {
  "welcome": "Fantezi Maceraya Hoş Geldiniz",
  "selectLanguage": "Dil Seçin",
  "selectTheme": "Tema Seçin",
  "startGame": "Oyuna Başla",
  "light": "Açık",
  "dark": "Koyu",
  "english": "İngilizce",
  "turkish": "Türkçe",
  "gameTitle": "Fantezi Macera",
  "chapter1": "Bölüm 1: Başlangıç",
  "paragraph1": "Kendinizi kadim bir ormanın kenarında dururken buluyorsunuz. Ağaçlar üzerinizde yükseliyor, dalları güneş ışığının çoğunu engelleyen bir gölgelik oluşturuyor. Dar bir yol önünüzdeki karanlığa doğru uzanıyor.",
  "paragraph2": "İlk adımınızı attığınızda, arkanızda bir hışırtı sesi duyuyorsunuz. Geri dönüyorsunuz, ama hiçbir şey görmüyorsunuz. Orman sizi izliyor gibi görünüyor, bir sonraki hamlenizi bekliyor.",
  "paragraph3": "İlerlemeye devam etmeye karar veriyorsunuz, yolu takip ederek ormanın derinliklerine doğru ilerliyorsunuz. Hava soğuyor ve ağaçlar arasında garip fısıltılar yankılanıyor gibi görünüyor. Burada kesinlikle bir şeyler yolunda gitmiyor.",
  "chapter2": "Bölüm 2: Keşif",
  "paragraph4": "Saatler sürmüş gibi görünen bir yürüyüşten sonra, gizemli runelerle kaplı kadim bir taş kemer buluyorsunuz. Semboller loş ışıkta hafifçe parlıyor, dünyevi olmayan bir enerjiyle nabız gibi atıyor.",
  "paragraph5": "Kemere yaklaştıkça, runeler daha parlak bir şekilde parıldamaya başlıyor. Kadim ve bilge bir ses, zihninize doğrudan konuşuyor gibi görünüyor ve size bir seçenek sunuyor: ilerlemeye devam etmek ya da geri dönmek.",
  "paragraph6": "Kemere doğru garip bir çekim hissediyorsunuz. Düşünmeden içinden geçiyorsunuz. Etrafınızdaki dünya değişiyor ve kendinizi tamamen farklı bir yerde buluyorsunuz - geniş, yıldızlı bir açıklıkta.",
  "chapter3": "Bölüm 3: Son Meydan Okuma",
  "paragraph7": "Açıklığın merkezinde, yıldızlara doğru uzanan muhteşem bir kristal kule duruyor. Yüzeyi ay ışığını bin farklı renkte yansıtıyor, nefes kesici bir görüntü oluşturuyor.",
  "paragraph8": "Kulenin yakınındaki gölgelerden bir figür beliriyor - uzun sakallı, gözleri çağların bilgeliğini barındıran yaşlı bir büyücü. Sıcak bir şekilde gülümsüyor ve selamlamak için elini uzatıyor.",
  "paragraph9": "Büyücü, her şeyi yutmakla tehdit eden kadim bir karanlıktan bu diyarı korumak için seçildiğinizi açıklıyor. Yolculuğunuz daha yeni başladı ve bu açıklığın ötesinde büyük maceralar sizi bekliyor.",
  "continue": "Devam Et",
  "back": "Geri",
  "next": "İleri"
};

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  
  const translations = {
    en: en,
    tr: tr
  };

  const changeLanguage = (lang) => {
    setLanguage(lang);
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

