import cover from "../../public/books/life-change.webp";

/** A paragraph, with an optional scripture reference set after it. */
export type Passage = { text: string; ref?: string };

export type LessonPoint = { title: string; note?: string; body: Passage[] };

export type Lesson = {
  id: string;
  number: string;
  topic: string;
  title: string;
  verse: Passage & { ref: string };
  intro: Passage[];
  /** The line that introduces the numbered points. */
  lead?: string;
  points: LessonPoint[];
  application: string[];
  prayer?: { title: string; text: string };
};

export const lifeChange = {
  title: "Life Change",
  subtitle: "The Key to Genuine Transformation",
  author: "Pastor Joel M. Montes",
  copyright: "Copyright 2017 Christian Life Center (CLC) Publisher. All rights reserved.",
  href: "/books/life-change",
  cover,
  coverAlt: "Life Change, The Key to Genuine Transformation, white lettering on a red brush stroke",
  summary:
    "Five short lessons for new believers, from salvation to discipleship. Each one opens with a verse and closes with questions to answer for yourself or with your life group.",
  epigraph: {
    text: "Change your life, not just your clothes. Come back to God, your God. And here’s why: God is kind and merciful. He takes a deep breath, puts up with a lot, this most patient God, extravagant in love...",
    ref: "Joel 2:13",
  },
};

// The wording follows the printed book. Check the book before editing it.
export const lessons: Lesson[] = [
  {
    id: "change-destination",
    number: "01",
    topic: "Salvation",
    title: "Change Destination",
    verse: {
      text: "For God so loved the world that He gave His one and only Son, that whoever believes in Him shall not perish but have eternal life.",
      ref: "John 3:16",
    },
    intro: [
      {
        text: "This verse tells us about God’s eternal plan, and you are included in it. Yes! God has a wonderful plan for you. He knows your hopes, dreams, and all the desires of your heart because He is the one who placed them there.",
      },
      {
        text: "The Bible tells us in Ecclesiastes 3:11 that God has placed eternity in the hearts of men, meaning that we are an eternal being and that the things that can truly satisfy us are not temporal but things that have an eternal value. Knowing God’s eternal plan for us is what brings real satisfaction.",
      },
    ],
    lead: "There are four things that we need to know about God’s Eternal Plan.",
    points: [
      {
        title: "We have destination",
        note: "Perish or Eternal Life",
        body: [
          {
            text: "Everyone has their own view of what life is like. But the truth is, life is a journey, and one day we are all going to reach our final destination, eternity. The Bible is clear that we only have two destinations when our journey of life is over: either we are going to perish in hell or have eternal life in heaven.",
          },
          { text: "Which destination are you going?" },
        ],
      },
      {
        title: "We have sinned",
        note: "The Sinful World",
        body: [
          {
            text: "The problem is that even though we want to go to heaven, we cannot because all of us have sinned. Sin separates us from God, and men have tried everything to be connected back to God, but we always fall short.",
          },
          { text: "“For all have sinned and fall short of the glory of God.”", ref: "Romans 3:23" },
          {
            text: "What sin does? It hurts us, our family, and most of all, God. The worst is that sin is punishable by eternal death—to perish in hell.",
          },
          {
            text: "“The payment for sin is death, but the gift that God freely gives is everlasting life found in Christ Jesus our Lord.”",
            ref: "Romans 6:23",
          },
        ],
      },
      {
        title: "Jesus our Savior",
        note: "God’s One and Only Son",
        body: [
          {
            text: "He is the only solution, so we can change our destination from perdition to eternal life. For God so loved the world that He gave His one and only Son. Jesus took our place, became the sacrifice, and died on the cross for our sin so we could be restored to God.",
          },
          {
            text: "“But God showed His great love for us by sending Christ to die for us while we were still sinners. And since we have been made right in God’s sight by the blood of Christ, He will certainly save us from God’s condemnation. For since our friendship with God was restored by the death of His Son while we were still His enemies, we will certainly be saved through the life of His Son.”",
            ref: "Romans 5:8-10",
          },
        ],
      },
      {
        title: "Faith in Jesus",
        note: "Believe",
        body: [
          {
            text: "Jesus promised us that whoever believes in Him will not perish but have eternal life. We can receive God’s gift of salvation by placing our faith in what Jesus has done on the cross for us. To believe is to trust Jesus.",
          },
          {
            text: "“For it is by grace you have been saved, through faith, and this is not from yourselves, it is the gift of God, not by works, so that no one can boast.”",
            ref: "Ephesians 2:8-9",
          },
        ],
      },
    ],
    application: [
      "Now, are you willing to surrender your sins before God and put your faith in Jesus alone for salvation? (Prayer of Salvation)",
      "Have you believed and confessed Jesus as your Lord and Master of your life?",
      "Are you willing to obey and follow Him for the rest of your life?",
    ],
    prayer: {
      title: "Prayer of Salvation",
      text: "Heavenly Father... I know that I am a sinner, and I’m sorry for my sin. I ask Jesus Christ to come into my heart, to wash away my sin, and to save my soul. Thank you, Jesus, for saving me and for giving me the gift of eternal life. In Your Name, I pray, Amen!",
    },
  },
  {
    id: "change-direction",
    number: "02",
    topic: "Repentance",
    title: "Change Direction",
    verse: {
      text: "Jesus answered, “I am the way, the truth, and the life. No one comes to the Father except through me.”",
      ref: "John 14:6",
    },
    intro: [
      {
        text: "This verse describes Jesus in three different ways: He is the way, the truth, and the life. These three descriptions could be applied in repentance if you want to reach your destination.",
      },
    ],
    lead: "When you repent, it involves the following:",
    points: [
      {
        title: "The way",
        note: "Change Direction",
        body: [
          {
            text: "The word repent comes from the Greek word “metanoia,” which means turning around and heading in a different direction.",
          },
          {
            text: "“There is a way that seems right to a man, but its end is the way of death.”",
            ref: "Proverbs 14:12",
          },
          {
            text: "The problem with lost people is that they don’t know that they are lost; they have no idea that every step they’re taking is getting closer to destruction unless they turn around (repent) and follow Jesus.",
          },
          {
            text: "“Enter through the narrow gate. For wide is the gate and broad is the road that leads to destruction, and many enter through it. But small is the gate and narrow is the road that leads to life, and only a few find it.”",
            ref: "Matthew 7:13-14",
          },
          {
            text: "There are two directions in which man is headed: the way of death that leads to destruction and the way that leads to life. The question is, which way are you going? If you’re headed for death and destruction, you must repent (change direction) and choose the direction that leads to life.",
          },
          {
            text: "St. Peter preached, “Repent, then, and turn to God, so that your sins may be wiped out, that times of refreshing may come from the Lord.”",
            ref: "Acts 3:19",
          },
          {
            text: "Repentance is turning away from your sins and turning back to God. The Bible declares that Jesus is the only way back to God. When we decide to follow His way, it is a sure thing that we won’t lose again.",
          },
        ],
      },
      {
        title: "The truth",
        note: "Change Mind",
        body: [
          {
            text: "Repentance is also a change of mind. To know the truth involves the mind. It will lead us to make a decision to change.",
          },
          {
            text: "The Apostle Paul said, “Do not conform any longer to the pattern of this world, but be transformed by the renewing of your mind.”",
            ref: "Romans 12:2",
          },
          {
            text: "In the story of the Prodigal Son, it says, When he came to his senses, he said, “How many of my father’s hired men have food to spare, and here I am starving to death! I will set out and go back to my father and say to him: Father, I have sinned against heaven and against you.”",
            // Printed as Luke 15:7-8 in the book; the passage is Luke 15:17-18.
            ref: "Luke 15:17-18",
          },
          {
            text: "This is a vivid example of changing one’s mind through repentance. It says “He came to his senses”. He now realized that what he did was wrong, so he made the decision to go back to his father.",
          },
          {
            text: "The truth is that when we follow Jesus, the Holy Spirit will bring conviction that will lead to true repentance and a change of mind.",
          },
          { text: "“And you shall know the truth, and the truth shall make you free.”", ref: "John 8:32" },
        ],
      },
      {
        title: "The life",
        note: "Change Life",
        body: [
          { text: "True repentance will eventually result in a new life." },
          {
            text: "John the Baptist called this the fruit of repentance. “Produce fruit in keeping with repentance.”",
            ref: "Luke 3:8",
          },
          {
            text: "When you truly repent, it’s not just thinking about it or saying that you’re sorry; it involves action—your lifestyle.",
          },
          {
            text: "There’s a story in the Bible about a man who truly repented when he had an encounter with Jesus. His name was Zacchaeus, a tax collector. Listen to what he said. But Zacchaeus stood up and said to the Lord, “Look, Lord! Here and now I give half of my possessions to the poor, and if I have cheated anybody out of anything, I will pay back four times the amount.”",
            ref: "Luke 19:8",
          },
          {
            text: "He made a decision to correct his past mistakes through retribution. He put action to his decision, which is why Jesus said to him, “Today salvation has come to this house, because this man, too, is a son of Abraham.”",
            ref: "Luke 19:9",
          },
          {
            text: "In his new life experience, the Apostle Paul declared, “Therefore, if anyone is in Christ, the new creation has come: the old has gone, the new is here!”",
            ref: "2 Corinthians 5:17",
          },
          {
            text: "Jesus said, “In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven.”",
            ref: "Matthew 5:16",
          },
        ],
      },
    ],
    application: [
      "Is your life going in a new direction?",
      "Are there things in your life that you need to turn away from and turn back to God?",
      "Are there weaknesses, sins, and struggles that you have surrendered but still feel condemned and need prayer to release?",
    ],
  },
  {
    id: "change-heart",
    number: "03",
    topic: "Forgiveness",
    title: "Change Heart",
    verse: {
      text: "And I will give you a new heart, and I will put a new spirit in you. I will take out your stony, stubborn heart and give you a tender, responsive heart.",
      ref: "Ezekiel 36:26",
    },
    intro: [
      { text: "How is your heart?" },
      {
        text: "Knowing the condition of your heart is very important. Your heart is the source of your life (Proverbs 4:23), and it determines the course of your life. If our hearts are affected, then everything around us is affected. You may have suffered a lot in your life, but God is so gracious that He promised a change of heart if we trusted in Him.",
      },
    ],
    points: [
      {
        title: "God forgave us",
        note: "He gave us a new heart and a new spirit",
        body: [
          {
            text: "You can know that you are unconditionally loved no matter what is going on in your life. Whether you are accepted or rejected by others, you can know that God has completely accepted, loved, and forgiven you.",
          },
          {
            text: "The more you understand His forgiveness, the more you’ll see your heart change. Forgiveness means getting what we don’t deserve. There’s no sin too great for God to forgive, and there’s no wound too deep for God to heal.",
          },
          { text: "“I tell you the truth, all sin and blasphemy can be forgiven.”", ref: "Mark 3:28" },
          {
            text: "The only sin God can’t forgive is the one you won’t take to Him! So take your broken heart to God, because He alone can give you a new heart.",
          },
        ],
      },
      {
        title: "Forgive others",
        note: "He will take your stony and stubborn heart",
        body: [
          {
            text: "We are forgiven to forgive, and it starts by letting go of the person who has hurt us the most. You may say it’s unfair! You’re right. Forgiveness isn’t fair. It wasn’t fair when God forgave you, and it’s unfair for you to forgive someone else. God doesn’t give us what we deserve; He gives us what we need.",
          },
          {
            text: "The Bible says God is just. One day, he’ll settle the score. In the meantime, we must let God fill our hearts with peace and grace.",
          },
          {
            text: "“Never avenge yourselves. Leave that to God, for He has said that He will repay those who deserve it.”",
            ref: "Romans 12:19",
          },
          {
            text: "The first step to forgiveness is to commit not to take justice into your own hands. Let go and let God.",
          },
          {
            text: "The truth is, forgiveness is not for them; it’s for us. We are the ones who suffer most when we choose not to forgive, but when we do forgive, the Lord sets our hearts free from the anger, bitterness, resentment, and hurt that previously imprisoned us.",
          },
          {
            text: "When you forgive, you set a prisoner free, but you discover that the real prisoner that you set free is yourself.",
          },
          {
            text: "Would you allow the Lord to take away your stony and stubborn heart and give you a new heart today?",
          },
        ],
      },
      {
        title: "Forgive yourself",
        note: "He will give you a tender and responsive heart",
        body: [
          {
            text: "There is one more person you need to forgive, and I believe it’s the most important one: YOU!",
          },
          {
            text: "Sometimes your own self is the hardest to forgive; you can’t easily let go of the past, and you live in pain and regret. If you do this, you will lose your self-worth and have the wrong image of yourself. You will have a hard time trusting people, yourself, and, above all, God. Who you are is affected by the condition of your heart.",
          },
          { text: "“As a man thinks in his heart so is he...”", ref: "Proverbs 23:7" },
          {
            text: "But you can change all that by reversing the way you see yourself and starting to see yourself the way God sees you. If God has forgiven you, you must start forgiving yourself. You are not greater than God if you cannot forgive yourself.",
          },
          {
            text: "Forgiving yourself brings healing to your self-image and changes your heart into a tender and responsive heart to follow His will.",
          },
        ],
      },
    ],
    application: [
      "Have you received God’s forgiveness in your life?",
      "Are there pains in your heart that were caused by people or yourself that you are carrying right now?",
      "Do you want to be free and release a prayer of forgiveness to them and to yourself?",
    ],
  },
  {
    id: "change-priority",
    number: "04",
    topic: "Lordship",
    title: "Change Priority",
    verse: {
      text: "And now, just as you accepted Christ Jesus as your Lord, you must continue to follow Him. Let your roots grow down into Him, and let your lives be built on Him. Then your faith will grow strong in the truth you were taught, and you will overflow with thankfulness.",
      ref: "Colossians 2:6-7",
    },
    intro: [
      {
        text: "You must accept Jesus not only as your Savior but as your Lord. Salvation is what Christ has done for us, but lordship is what we can do for Him. Lordship simply means “Number One”. Accepting Him as your Lord means making Him the number one and top priority of your life. It’s all about coming into complete surrender and knowing that He knows what’s best for you.",
      },
      {
        text: "“If you declare with your mouth, “Jesus is Lord,” and believe in your heart that God raised Him from the dead, you will be saved.”",
        ref: "Romans 10:9",
      },
    ],
    lead: "When you accept Jesus as your Lord:",
    points: [
      {
        title: "You must continue to follow Him",
        body: [
          {
            text: "As you accept Jesus as your Savior and Lord, you must continue to follow Him to the end. It’s very easy to begin, but it’s another thing to finish. So if you want to finish, you must continue. It’s like joining a race; only those who reach the finish line will be rewarded.",
          },
          {
            text: "“And they continued steadfastly in the apostles’ doctrine and fellowship, in the breaking of bread, and in prayers.”",
            ref: "Acts 2:42",
          },
          {
            text: "The early Christians, after they accepted Jesus Christ as their Lord, continued to follow Him steadfastly or unwaveringly.",
          },
          {
            text: "“Then Jesus said to His disciples, “If any of you wants to be my follower, you must give up your own way, take up your cross, and follow me.”",
            ref: "Matthew 16:24",
          },
          {
            text: "To follow Christ, you must give up your own ways. That’s the way of discipleship and lordship. His ways must now be your priority, and you must give up your own. That’s what it means to follow Him steadfastly.",
          },
        ],
      },
      {
        title: "Let your roots grow down into Him",
        body: [
          { text: "To continue to follow the Lordship of Jesus, you must be rooted in Him." },
          {
            text: "A Christian is also compared to a tree. In order for a tree to grow and bear fruit, its roots must go deep into Christ because He is the source of life and strength. Before you grow up, you must first grow down.",
          },
          {
            text: "“That person is like a tree planted by streams of water, which yields its fruit in season and whose leaf does not wither—whatever they do prospers.”",
            ref: "Psalm 1:3",
          },
          {
            text: "When a tree is rooted deeply, it won’t wither, and you will become fruitful and successful.",
          },
        ],
      },
      {
        title: "Let your lives be built on Him",
        body: [
          {
            text: "To be strong and be able to continue to follow His Lordship, you must also be built on Him. Like a building, its foundation must be strong. The higher a building goes, the deeper its foundation. Jesus told a parable about a wise builder. If you declare that Jesus is your Lord, you must be obedient to His words.",
          },
          {
            text: "“Not everyone who says to me, ‘Lord, Lord,’ will enter the kingdom of heaven, but only the one who does the will of my Father who is in heaven.”",
            ref: "Matthew 7:21",
          },
          {
            text: "“Therefore everyone who hears these words of mine and puts them into practice is like a wise man who built his house on the rock.”",
            ref: "Matthew 7:24",
          },
        ],
      },
      {
        title: "That your faith will grow strong",
        body: [
          {
            text: "When we follow God’s will, it comes with being faithful. Our faith in His Lordship will always be tested. Temptations and destructions may come, but when you know who rules your life and where your faith is founded, you will be strong and not fall.",
          },
        ],
      },
      {
        title: "And you will overflow with thankfulness",
        body: [
          {
            text: "Lordship can bring us a sense of security and joy that will result in an overflow of thankfulness. This is the difference between religion and relationships. We follow Jesus not because we have to, but because we love to. When we understand that He’s a good Lord and Master, we will live a life of gratitude for him. We obey Him out of gratitude and thanksgiving in our hearts.",
          },
        ],
      },
    ],
    application: [
      "Are there areas in your life that you need to submit to His Lordship?",
      "Are you willing to make Him the “number one” in your life?",
      "Are you willing to lay down your will and let His will be done in your life through prayer?",
    ],
  },
  {
    id: "change-lifestyle",
    number: "05",
    topic: "Discipleship",
    title: "Change Lifestyle",
    verse: {
      text: "And every day, in the Temple and from house to house, they continued to teach and preach this message: “Jesus is the Messiah.”",
      ref: "Acts 5:42",
    },
    intro: [
      {
        text: "This verse shows us the next steps after the early Christians in Jerusalem received Jesus as their personal savior and Lord and how they continued in the Lord.",
      },
    ],
    lead: "The following are the steps you must take if you really want to follow Christ and continue serving Him for the rest of your life.",
    points: [
      {
        title: "Daily devotional",
        note: "“And everyday...”",
        body: [
          {
            text: "The Christian life is a daily walk. Just as in the physical world, you don’t eat once a week but every day. You need to read the Bible every day because this is our spiritual food. “But Jesus told him, “People do not live by bread alone, but by every word that comes from the mouth of God.”",
            ref: "Matthew 4:4",
          },
          {
            text: "You may start reading from the Gospel of John one chapter a day and, after reading, pray. Prayer is our way to communicate with God: thank Him, tell Him your requests, or just talk to Him in your own words from your heart.",
          },
        ],
      },
      {
        title: "Church attendance",
        note: "“In the temple...”",
        body: [
          {
            text: "The temple is a place of worship; it is commonly known today as the church. The church is not a building, as we think it is, but the Bible tells us that it’s a group of people who love God. Church is not a place to go, but a family to belong to. You belong to the greatest family when you become a Christian; you have joined a family, sometimes called “the body of Christ.” Which means you are now “related” to Christians all over the world!",
          },
          {
            text: "Find a local Bible-believing church that you can come to every Sunday to worship God and listen to His words. You must join a spiritual home and family where we can grow in the Lord.",
          },
          {
            text: "“And let us not neglect our meeting together, as some people do, but encourage one another, especially now that the day of His return is drawing near.”",
            ref: "Hebrews 10:25",
          },
        ],
      },
      {
        title: "Small groups",
        note: "“From house to house...”",
        body: [
          {
            text: "A life group is where you can receive encouragement, acceptance, and love. It meets in houses, school campuses, offices, malls, parks, etc. during the week for you to fellowship with other Christians in a small group setting.",
          },
          {
            text: "We encourage you to be part of a small group because “we” are better together. Every group has a leader who will mentor and disciple you and take care of your spiritual life. It takes other people to bring out the best in you. Just like an athlete won’t become a champion without a coach.",
          },
        ],
      },
      {
        title: "Equipping",
        note: "“Continued to teach...”",
        body: [
          {
            text: "God would like to use you to fulfill his purpose for your life. Everyone has the potential to become a leader. You need to be trained and equipped to become effective at what God wants us to do.",
          },
          {
            text: "God wants to use you to change many lives, but it has to start with you. In this process, you will experience fire, freedom, and focus! You will encounter God in a way that you have never experienced before.",
          },
          {
            text: "An encounter is a 3-day retreat that will lead you to discover everything that God has for you. There is so much in you that you need to discover if you will attend and allow God to work in your life.",
          },
        ],
      },
      {
        title: "Evangelism",
        note: "“And preach this message: ‘Jesus is the Messiah.’”",
        body: [
          {
            text: "You need to tell others about Jesus. It is very important to share the good news that Jesus Christ is the Messiah or Savior. Tell your friends that you have already accepted Him as your personal Lord and Savior, and invite them to come to church with you. I can help you share the gospel with others. Preaching the gospel is God’s great commission that needs to be obeyed.",
          },
          {
            text: "And then he told them, “Go into all the world and preach the Good News to everyone. Anyone who believes and is baptized will be saved. But anyone who refuses to believe will be condemned.”",
            ref: "Mark 16:15-16",
          },
        ],
      },
    ],
    application: [
      "Would you allow me to teach you how to establish your prayer life?",
      "Would you be willing to be part of a life group?",
      "Would you be willing to join the retreat on the next schedule?",
      "Can you make a short and simple prayer to Jesus, thanking Him for bringing about a change in you and helping you see the things that need to be changed in your life?",
    ],
  },
];
