// Sports Data for SportsInfo.com with Famous Players for All Sports
const sportsData = [
    {
        id: "football",
        name: "Football",
        icon: "futbol",
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80",
        description: "Association football, commonly known as football or soccer, is a team sport played between two teams of 11 players.",
        players: 11,
        teamGame: true,
        keywords: ["soccer", "football", "fifa", "champions league", "world cup"],
        countries: ["Brazil", "Germany", "Argentina", "France", "Spain", "Italy", "England", "Portugal"],
        playersList: [
            {
                name: "Lionel Messi",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGv0ZIrLidHrXmxdSY38qwW3_FyQZhJo-sFQ&s",
                country: "Argentina",
                sport: "Football",
                achievements: "7 Ballon d'Or awards, 4 Champions League titles, World Cup winner (2022)",
                description: "Considered one of the greatest footballers of all time, Messi has won a record seven Ballon d'Or awards and led Argentina to World Cup victory in 2022.",
                careerSpan: "2004-Present",
                majorTitles: "10 La Liga, 4 Champions League, 1 World Cup",
                worldRanking: "#1 (Multiple years)",
                records: "Most goals in a calendar year (91), Most Ballon d'Or awards (7)"
            },
            {
                name: "Cristiano Ronaldo",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvO7kTFZJWdo_9sb2DQZSTkFdc1qW8A6ZQiw&s",
                country: "Portugal",
                sport: "Football",
                achievements: "5 Ballon d'Or awards, 5 Champions League titles, European Championship winner (2016)",
                description: "One of the most prolific goalscorers in football history, Ronaldo has won five Ballon d'Or awards and led Portugal to their first major trophy at Euro 2016.",
                careerSpan: "2002-Present",
                majorTitles: "5 Champions League, 3 Premier League, 2 La Liga, 2 Serie A",
                worldRanking: "#1 (Multiple years)",
                records: "Most international goals, Most Champions League goals"
            },
            {
                name: "Pelé",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk43srWx-LpmgXb-vQuF13_0QP_GeB48_C6A&s",
                country: "Brazil",
                sport: "Football",
                achievements: "3 World Cup titles, 1,281 career goals, FIFA Player of the Century",
                description: "Widely regarded as one of the greatest football players of all time, Pelé won three World Cups with Brazil and scored over 1,000 career goals.",
                careerSpan: "1956-1977",
                majorTitles: "3 World Cups, 2 Copa Libertadores",
                worldRanking: "Considered greatest of 20th century",
                records: "Youngest World Cup winner (17), Most goals for Brazil (77)"
            }
        ]
    },
    {
        id: "cricket",
        name: "Cricket",
        icon: "baseball-ball",
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Cricket is a bat-and-ball game played between two teams of eleven players on a field at the centre of which is a 22-yard pitch.",
        players: 11,
        teamGame: true,
        keywords: ["cricket", "test", "odi", "t20", "icc"],
        countries: ["India", "Australia", "England", "Pakistan", "South Africa", "New Zealand", "West Indies", "Sri Lanka"],
        playersList: [
            {
                name: "Sachin Tendulkar",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSErQGkrQVX3zGxoMox8jS0eOKCrHc1C34MkA&s",
                country: "India",
                sport: "Cricket",
                achievements: "100 international centuries, 200 Test matches, 2011 World Cup winner",
                description: "Known as the 'God of Cricket', Tendulkar holds numerous batting records including being the first to score 100 international centuries.",
                careerSpan: "1989-2013",
                majorTitles: "2011 World Cup, 2007 T20 World Cup",
                worldRanking: "#1 Test Batsman (Multiple years)",
                records: "Most runs in Tests and ODIs, Most centuries in international cricket"
            },
            {
                name: "Don Bradman",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj8LaYJRKsBMW9tgf6GvRmGsfUKvQrMsY_kg&s",
                country: "Australia",
                sport: "Cricket",
                achievements: "Test batting average of 99.94, 29 Test centuries, Knighted for services to cricket",
                description: "Widely acknowledged as the greatest batsman of all time, Bradman's career Test batting average of 99.94 is considered the greatest achievement in any major sport.",
                careerSpan: "1928-1948",
                majorTitles: "Multiple Ashes series",
                worldRanking: "Greatest batsman in history",
                records: "Highest Test batting average (99.94), Fastest to 5,000 Test runs"
            },
            {
                name: "Virat Kohli",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXd7IOQ0NKyGMznUdvuNfPqT1PjyLLWs2PlA&s",
                country: "India",
                sport: "Cricket",
                achievements: "ICC Cricketer of the Decade, Fastest to 8,000-12,000 ODI runs, Most ODI centuries",
                description: "Known for his aggressive batting style and exceptional consistency across all formats, Kohli is considered one of the best batsmen of his generation.",
                careerSpan: "2008-Present",
                majorTitles: "2011 World Cup, 2013 Champions Trophy",
                worldRanking: "#1 ODI Batsman (Multiple years)",
                records: "Fastest to 8,000, 9,000, 10,000, 11,000 ODI runs"
            }
        ]
    },
    {
        id: "tennis",
        name: "Tennis",
        icon: "table-tennis-paddle-ball",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZxO_ECwnCJ-j1wpja3QZv3mW8w65GyZFBLg&s",
        description: "Tennis is a racket sport that can be played individually against a single opponent or between two teams of two players each.",
        players: 1,
        teamGame: false,
        keywords: ["tennis", "wimbledon", "grand slam", "roland garros", "us open"],
        countries: ["Switzerland", "Spain", "Serbia", "United States", "Australia", "Russia", "France", "Germany"],
        playersList: [
            {
                name: "Roger Federer",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrYmic99WMSEPw-SbZSakiIxp1UN8ro4tVyA&s",
                country: "Switzerland",
                sport: "Tennis",
                achievements: "20 Grand Slam titles, 310 weeks at World No. 1, 6 ATP Finals titles",
                description: "Federer is widely regarded as one of the greatest tennis players of all time, holding the record for most weeks spent as world No. 1 and winning 20 Grand Slam singles titles.",
                careerSpan: "1998-2022",
                majorTitles: "20 Grand Slams, 6 ATP Finals",
                worldRanking: "#1 (310 weeks)",
                records: "Most weeks at World No. 1, Oldest World No. 1"
            },
            {
                name: "Serena Williams",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoDHre68T_FKPeedjwYqoQRWMqhIbVDzsd_w&s",
                country: "United States",
                sport: "Tennis",
                achievements: "23 Grand Slam singles titles, 4 Olympic gold medals, 319 weeks at World No. 1",
                description: "Williams is considered one of the greatest female tennis players of all time, holding the Open Era record for most Grand Slam singles titles and spending 319 weeks as world No. 1.",
                careerSpan: "1995-2022",
                majorTitles: "23 Grand Slams, 4 Olympic Golds",
                worldRanking: "#1 (319 weeks)",
                records: "Most Grand Slam titles in Open Era, Career Golden Slam"
            },
            {
                name: "Novak Djokovic",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpKDmdlvF1K8IZhwSjhGeZi-HaGtQGgD7TCQ&s",
                country: "Serbia",
                sport: "Tennis",
                achievements: "24 Grand Slam titles, 389 weeks at World No. 1, Career Golden Masters",
                description: "Djokovic holds numerous records including most Grand Slam titles in men's singles and most weeks as world No. 1. He is the only player to win all nine Masters tournaments.",
                careerSpan: "2003-Present",
                majorTitles: "24 Grand Slams, 6 ATP Finals",
                worldRanking: "#1 (389 weeks - record)",
                records: "Most Grand Slam titles (24), Most weeks at World No. 1"
            }
        ]
    },
    {
        id: "basketball",
        name: "Basketball",
        icon: "basketball",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1190&q=80",
        description: "Basketball is a team sport in which two teams, most commonly of five players each, opposing one another on a rectangular court.",
        players: 5,
        teamGame: true,
        keywords: ["basketball", "nba", "hoops", "b-ball"],
        countries: ["United States", "Spain", "Argentina", "France", "Lithuania", "Serbia", "Greece", "Australia"],
        playersList: [
            {
                name: "Michael Jordan",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREIgveFR8kFR5ubDxT8S45fdJr6tE_sK3Fow&s",
                country: "United States",
                sport: "Basketball",
                achievements: "6× NBA champion, 6× NBA Finals MVP, 5× NBA MVP, 14× NBA All-Star",
                description: "Michael Jordan is widely considered the greatest basketball player of all time. He played 15 seasons in the NBA, winning six championships with the Chicago Bulls.",
                careerSpan: "1984-1993, 1995-1998, 2001-2003",
                majorTitles: "6 NBA Championships, 2 Olympic Gold Medals",
                worldRanking: "Widely regarded as #1 all-time",
                records: "Highest career scoring average (30.1 ppg), 10 scoring titles"
            },
            {
                name: "LeBron James",
                image: "https://img.olympics.com/images/image/private/t_s_pog_staticContent_hero_xl_2x/f_auto/primary/ywjjv6pml5diu5cwid21",
                country: "United States",
                sport: "Basketball",
                achievements: "4× NBA champion, 4× NBA MVP, 4× NBA Finals MVP, 19× NBA All-Star",
                description: "LeBron James is considered one of the greatest basketball players in history. Known for his versatility, basketball IQ, and longevity, he has broken numerous records.",
                careerSpan: "2003-Present",
                majorTitles: "4 NBA Championships, 2 Olympic Gold Medals",
                worldRanking: "Top 2 all-time, still active",
                records: "All-time leading scorer, only player with 10,000+ points, rebounds, and assists"
            },
            {
                name: "Kareem Abdul-Jabbar",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjnxLFUoDudBb75nqVtjgmr8RQTMS-chBJ4w&s",
                country: "United States",
                sport: "Basketball",
                achievements: "6× NBA champion, 6× NBA MVP, 19× NBA All-Star, All-time leading scorer (until 2023)",
                description: "Kareem Abdul-Jabbar is considered one of the greatest basketball players of all time. During his 20-year career, he was a record six-time NBA MVP.",
                careerSpan: "1969-1989",
                majorTitles: "6 NBA Championships",
                worldRanking: "Top 3 all-time",
                records: "Most MVP awards (6), Most All-Star selections (19)"
            }
        ]
    },
    {
        id: "golf",
        name: "Golf",
        icon: "golf-ball-tee",
        image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Golf is a club-and-ball sport in which players use various clubs to hit balls into a series of holes on a course in as few strokes as possible.",
        players: 1,
        teamGame: false,
        keywords: ["golf", "pga", "masters", "open championship"],
        countries: ["United States", "United Kingdom", "Australia", "South Africa", "Japan", "South Korea", "Sweden", "Spain"],
        playersList: [
            {
                name: "Tiger Woods",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhoLluPFjcWczCPT2W0zoHc4XrXFtVpChErw&s",
                country: "United States",
                sport: "Golf",
                achievements: "15 major championships, 82 PGA Tour wins, 683 weeks at World No. 1",
                description: "Tiger Woods is widely regarded as one of the greatest golfers of all time. He revolutionized the sport with his athleticism, mental toughness, and dominance.",
                careerSpan: "1996-Present",
                majorTitles: "15 major championships",
                worldRanking: "683 weeks at World No. 1 (record)",
                records: "Lowest scoring average (68.17 in 2000), Career Grand Slam"
            },
            {
                name: "Jack Nicklaus",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5P8SzG2N24tZzOM09uyBrXoFi1e5Xs0QaPQ&s",
                country: "United States",
                sport: "Golf",
                achievements: "18 major championships (record), 73 PGA Tour wins, 6 Masters titles",
                description: "Jack Nicklaus, known as 'The Golden Bear,' holds the record for most major championships with 18 victories. His career spanned 25 years of consistent excellence.",
                careerSpan: "1961-2005",
                majorTitles: "18 major championships",
                worldRanking: "Considered greatest before Tiger Woods",
                records: "Most major championships (18), Oldest Masters winner (46)"
            },
            {
                name: "Arnold Palmer",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDerPSO7BTCo5bl8J-eIqnFWXUQG8eJmGbpw&s",
                country: "United States",
                sport: "Golf",
                achievements: "7 major championships, 62 PGA Tour wins, 4 Masters titles",
                description: "Arnold Palmer, known as 'The King,' was one of golf's most popular figures and helped popularize the sport on television. His charisma and aggressive playing style made him a fan favorite.",
                careerSpan: "1955-2006",
                majorTitles: "7 major championships",
                worldRanking: "One of the 'Big Three' of golf",
                records: "First golfer to win $1 million on PGA Tour, 50 consecutive Masters appearances"
            }
        ]
    },
    {
        id: "athletics",
        name: "Athletics",
        icon: "person-running",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlL1fjsn4mjV91AoqXiwBy13-u096qHqylLA&s",
        description: "Athletics is a collection of sporting events that involve competitive running, jumping, throwing, and walking.",
        players: 1,
        teamGame: false,
        keywords: ["track and field", "running", "jumping", "throwing", "olympics"],
        countries: ["United States", "Jamaica", "Kenya", "Ethiopia", "Great Britain", "Germany", "China", "Russia"],
        playersList: [
            {
                name: "Usain Bolt",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpH1wdaMb4b9rjCWl3Dhxlu7b5ain0PbTbwQ&s",
                country: "Jamaica",
                sport: "Athletics",
                achievements: "8 Olympic gold medals, 11 World Championships gold, World record in 100m and 200m",
                description: "Widely considered the greatest sprinter of all time, Bolt is the world record holder in the 100 metres, 200 metres, and 4 × 100 metres relay.",
                careerSpan: "2004-2017",
                majorTitles: "8 Olympic Gold Medals, 11 World Championship Golds",
                worldRanking: "Fastest man in history",
                records: "100m world record (9.58s), 200m world record (19.19s)"
            },
            {
                name: "Carl Lewis",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPzACP7qii0nWf4gFLhvXMiLc2AJPvgjwAjw&s",
                country: "United States",
                sport: "Athletics",
                achievements: "9 Olympic gold medals, 8 World Championships gold, 65 consecutive long jump wins",
                description: "One of only three athletes to win nine Olympic gold medals. Lewis won gold in the same event (long jump) in four consecutive Olympics.",
                careerSpan: "1979-1997",
                majorTitles: "9 Olympic Gold Medals",
                worldRanking: "One of greatest track & field athletes",
                records: "4 consecutive Olympic long jump golds, World records in 100m and 4x100m"
            },
            {
                name: "Florence Griffith-Joyner",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ18hIpuB9x26npfchBghk4jkdMWJIV7snv0w&s",
                country: "United States",
                sport: "Athletics",
                achievements: "3 Olympic gold medals, 1 silver, World records in 100m and 200m",
                description: "Known as 'Flo-Jo', she set world records in the 100m and 200m which still stand today. She was known for her flamboyant style and record-breaking performances.",
                careerSpan: "1980-1988",
                majorTitles: "3 Olympic Gold Medals",
                worldRanking: "Fastest woman in history",
                records: "100m world record (10.49s), 200m world record (21.34s) - both still standing"
            }
        ]
    },
    {
        id: "judo",
        name: "Judo",
        icon: "user-ninja",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-z5Am16VlUuMzQLG1fcTmuRmZ2KpZ2PeG3w&s",
        description: "Judo is a modern martial art, combat and Olympic sport created in Japan in 1882 by Jigoro Kano.",
        players: 1,
        teamGame: false,
        keywords: ["judo", "martial arts", "jujutsu", "grappling"],
        countries: ["Japan", "France", "South Korea", "Brazil", "Germany", "Russia", "Mongolia", "United States"],
        playersList: [
            {
                name: "Teddy Riner",
                image: "https://i.eurosport.com/2021/07/30/3187460-65304468-2560-1440.jpg",
                country: "France",
                sport: "Judo",
                achievements: "10 World Championship titles, 2 Olympic gold medals, 154 consecutive wins",
                description: "Considered one of the greatest judokas of all time, Riner dominated the heavyweight division for over a decade with his incredible strength and technique.",
                careerSpan: "2006-Present",
                majorTitles: "2 Olympic Golds, 10 World Championships",
                worldRanking: "#1 Heavyweight for most of career",
                records: "Most World Championship titles (10), Longest unbeaten streak (154 matches)"
            },
            {
                name: "Ryoko Tani",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTruGisTVDRreHjcNCaZfT0RZurA3e1WLkhHA&s",
                country: "Japan",
                sport: "Judo",
                achievements: "2 Olympic gold medals, 1 silver, 2 bronze, 7 World Championship titles",
                description: "Known as 'Yawara-chan', Tani is one of the most successful female judokas in history, dominating the extra-lightweight division for over 15 years.",
                careerSpan: "1991-2012",
                majorTitles: "2 Olympic Golds, 7 World Championships",
                worldRanking: "#1 in her division for 13 years",
                records: "Most Olympic medals in judo (5), Longest reign as world #1"
            },
            {
                name: "Tadahiro Nomura",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbatQ_oHPUzCXRCadE0bL1BrRAcQglCW12eQ&s",
                country: "Japan",
                sport: "Judo",
                achievements: "3 consecutive Olympic gold medals (1996, 2000, 2004), World Championship title",
                description: "The only judoka to win three Olympic gold medals. Nomura dominated the extra-lightweight division with his signature seoi-nage technique.",
                careerSpan: "1993-2008",
                majorTitles: "3 Olympic Gold Medals",
                worldRanking: "#1 in his division for a decade",
                records: "Only judoka with 3 Olympic golds, Undefeated in Olympic competition"
            }
        ]
    },
    {
        id: "motorcycle",
        name: "Motorcycle Racing",
        icon: "motorcycle",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLxXsp9__X8QMHeaY04K19TdEGGfHBM3GoAg&s",
        description: "Motorcycle racing is the sport of racing motorcycles. Major varieties include motorcycle road racing and off-road racing.",
        players: 1,
        teamGame: false,
        keywords: ["motogp", "motocross", "superbike", "road racing"],
        countries: ["Italy", "Spain", "Australia", "United Kingdom", "Japan", "United States", "Germany", "France"],
        playersList: [
            {
                name: "Valentino Rossi",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVt3SWYK5gMcS_WjlQxHftrZkbXjr0S-ZJvA&s",
                country: "Italy",
                sport: "Motorcycle Racing",
                achievements: "9 World Championships (7 in MotoGP), 115 Grand Prix wins, 235 podium finishes",
                description: "Known as 'The Doctor', Rossi is considered one of the greatest motorcycle racers of all time. His rivalry with other riders and charismatic personality made him a global superstar.",
                careerSpan: "1996-2021",
                majorTitles: "9 World Championships",
                worldRanking: "One of greatest in MotoGP history",
                records: "Most premier class wins (89), Longest winning career in GP racing"
            },
            {
                name: "Marc Márquez",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSa_MMGwKKO-4dwJWTCu89gLyh5qFbAb1u2lA&s",
                country: "Spain",
                sport: "Motorcycle Racing",
                achievements: "8 World Championships (6 in MotoGP), 85 Grand Prix wins, Youngest premier class champion",
                description: "Known for his aggressive riding style and incredible talent, Márquez dominated MotoGP in the 2010s, winning multiple championships with Honda.",
                careerSpan: "2008-Present",
                majorTitles: "8 World Championships",
                worldRanking: "#1 MotoGP rider for multiple seasons",
                records: "Youngest premier class champion (20 years, 266 days), Most wins in a rookie season"
            },
            {
                name: "Giacomo Agostini",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs7J8_tbM2139BuOnH9Ro6sEwJ58s4O_BDyA&s",
                country: "Italy",
                sport: "Motorcycle Racing",
                achievements: "15 World Championships, 122 Grand Prix wins, 8 consecutive 500cc titles",
                description: "Considered one of the greatest motorcycle racers of all time, Agostini dominated Grand Prix racing in the 1960s and 1970s with MV Agusta.",
                careerSpan: "1964-1977",
                majorTitles: "15 World Championships",
                worldRanking: "Most successful in Grand Prix history",
                records: "Most 500cc championships (8), Highest win percentage in a season (100%)"
            }
        ]
    },
    {
        id: "volleyball",
        name: "Volleyball",
        icon: "volleyball",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCHLej03lIMzbv7tuFCM8gzxcxM4gxSWACaw&s",
        description: "Volleyball is a team sport in which two teams of six players are separated by a net.",
        players: 6,
        teamGame: true,
        keywords: ["volleyball", "beach volleyball", "spike", "block"],
        countries: ["Brazil", "United States", "Russia", "Italy", "Poland", "Japan", "Serbia", "Cuba"],
        playersList: [
            {
                name: "Karch Kiraly",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyidMjK5CZugT2r9M5KEHBLQSOC_4A9C0X_Q&s",
                country: "United States",
                sport: "Volleyball",
                achievements: "3 Olympic gold medals (2 indoor, 1 beach), Only player with Olympic gold in both",
                description: "Considered the greatest volleyball player of all time, Kiraly excelled in both indoor and beach volleyball, winning multiple championships and accolades.",
                careerSpan: "1981-2000",
                majorTitles: "3 Olympic Gold Medals",
                worldRanking: "Top player in both indoor and beach volleyball",
                records: "Only player with Olympic gold in both indoor and beach volleyball"
            },
            {
                name: "Giba (Gilberto Godoy Filho)",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1-Tg3rp59lZZlfxirP8XJbTmEfudEhdEEUw&s",
                country: "Brazil",
                sport: "Volleyball",
                achievements: "2 Olympic gold medals, 3 World Championships, Multiple World Cup titles",
                description: "Giba is one of the most decorated volleyball players in history, known for his incredible athleticism, leadership, and clutch performances.",
                careerSpan: "1995-2014",
                majorTitles: "2 Olympic Gold Medals, 3 World Championships",
                worldRanking: "One of the greatest outside hitters",
                records: "Multiple MVP awards in international competitions"
            },
            {
                name: "Sergey Tetyukhin",
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ833zOTW9ggJ-oCbeSoChbl86-ywtVIjtSsw&s",
                country: "Russia",
                sport: "Volleyball",
                achievements: "4 Olympic medals (1 gold, 2 silver, 1 bronze), Multiple World Championship titles",
                description: "Tetyukhin is one of the most successful volleyball players in history, known for his versatility, skill, and longevity in the sport.",
                careerSpan: "1996-2016",
                majorTitles: "1 Olympic Gold, 2 World Championships",
                worldRanking: "One of the greatest setters in volleyball history",
                records: "Most Olympic volleyball medals (4)"
            }
        ]
    },
    {        
        id: "chess",
        name: "Chess",
        icon: "chess-king",
        image: "https://cdn11.bigcommerce.com/s-5p6k1/images/stencil/original/image-manager/chess-sets-banner.jpg",
        description: "Chess is a two-player strategy board game played on a checkered board with 64 squares arranged in an 8×8 grid.",
        players: 1,
        teamGame: false,
        keywords: ["chess", "grandmaster", "fide", "checkmate"],
        countries: ["Russia", "India", "China", "United States", "Norway", "Ukraine", "Armenia", "Azerbaijan"],
        playersList: [
    {
        name: "Magnus Carlsen",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIoJ9uzSJEV49qf5TRWHmHH2HpwbNRjSqS2A&s",
        country: "Norway",
        sport: "Chess",
        achievements: "5-time World Chess Champion, Highest FIDE rating in history (2882), Longest unbeaten streak in classical chess",
        description: "Magnus Carlsen is a Norwegian chess grandmaster who is the current five-time World Chess Champion. He is considered one of the greatest chess players of all time and has held the number 1 position in the FIDE world chess rankings since 2013.",
        careerSpan: "2004-Present",
        majorTitles: "5 World Chess Championships, 3 World Rapid Championships, 5 World Blitz Championships",
        worldRanking: "World #1 (since 2013)",
        records: "Highest FIDE rating ever (2882), Longest unbeaten streak (125 games)"
    },
    {
        name: "Garry Kasparov",
        image: "https://images.squarespace-cdn.com/content/v1/5f625f3e294ff1617ea23b77/e3d0c9b2-d2da-46dd-b321-611af8eead1d/Garry-Kasparov.jpg",
        country: "Russia",
        sport: "Chess",
        achievements: "World Chess Champion for 15 years, Highest rating of 2851 in 1999, Youngest undisputed World Champion at age 22",
        description: "Garry Kasparov is a Russian chess grandmaster, former World Chess Champion, and political activist. He is widely considered one of the greatest chess players of all time and held the official FIDE world title from 1985 to 1993.",
        careerSpan: "1978-2005",
        majorTitles: "World Chess Champion (1985-2000), 11 Chess Oscars",
        worldRanking: "World #1 for 255 months (record)",
        records: "Highest rating pre-Carlsen era (2851), Youngest World Champion"
    },
    {
        name: "Judit Polgár",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSJxvEgzMAfgYrSsgLq0C6NwHnKWKiHiqnwg&s",
        country: "Hungary",
        sport: "Chess",
        achievements: "Strongest female chess player in history, Peak rating of 2735, Defeated 11 world champions",
        description: "Judit Polgár is a Hungarian chess grandmaster, generally considered the strongest female chess player of all time. She was the youngest person ever to achieve the title of Grandmaster at age 15 years and 4 months.",
        careerSpan: "1988-2014",
        majorTitles: "Grandmaster title at 15, Peak rating 2735",
        worldRanking: "Peak ranking: World #8",
        records: "Youngest Grandmaster ever, Only woman in top 10"
    }
]
    },
    {
        id: "billiards",
        name: "Billiards",
        icon: "dice",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgKSpPHuZFKVUbsesWfK4gaXFCv8lnzeMl5Q&s",
        description: "Billiards is a cue sport that is played by striking billiard balls with a cue stick on a cloth-covered table bounded by rubber cushions.",
        players: 1,
        teamGame: false,
        keywords: ["pool", "snooker", "cue sports", "8-ball"],
        countries: ["United States", "United Kingdom", "China", "Philippines", "Taiwan", "Japan", "Germany", "Netherlands"],
        playersList: [
    {
        name: "Efren Reyes",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM5BAP0lc5rJks4ovYE2KLCDX1KVl0TBPkGg&s",
        country: "Philippines",
        sport: "Billiards",
        achievements: "World Pool Champion (1999), US Open 9-Ball Champion (1994, 1997), First player to win world championships in two different pool disciplines",
        description: "Efren Reyes is a Filipino professional pool player. Nicknamed 'The Magician', Reyes is widely considered one of the greatest pool players of all time. He was the first player in history to win world championships in two different pool disciplines.",
        careerSpan: "1978-Present",
        majorTitles: "World 8-Ball Champion (2004), World 9-Ball Champion (1999), 2× US Open Champion",
        worldRanking: "Considered greatest pool player of all time",
        records: "First to win world titles in 8-ball and 9-ball"
    },
    {
        name: "Ronnie O'Sullivan",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGzbu0S44NXYktjt7zjhqy_1InaYlhaST_Kw&s",
        country: "England",
        sport: "Billiards (Snooker)",
        achievements: "7-time World Snooker Champion, Record 7 Masters titles, Record 7 UK Championship titles",
        description: "Ronnie O'Sullivan is an English professional snooker player, widely considered the greatest snooker player of all time. He is known for his rapid playing style, earning him the nickname 'The Rocket', and holds numerous records in the sport.",
        careerSpan: "1992-Present",
        majorTitles: "7 World Championships, 7 UK Championships, 7 Masters titles",
        worldRanking: "Multiple times World #1",
        records: "Fastest maximum break (5 minutes 8 seconds), Most ranking titles (39+)"
    },
    {
        name: "Allison Fisher",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxdSWk1CK_qQpkMZMi82wqZS7Fuvxk-pHgCw&s",
        country: "England",
        sport: "Billiards",
        achievements: "4-time WPBA World Champion, 11-time WPBA National Champion, 80+ professional titles",
        description: "Allison Fisher is an English professional pool and former snooker player. Known as 'The Duchess of Doom', she dominated women's professional pool in the 1990s and 2000s, winning over 80 professional titles.",
        careerSpan: "1985-Present",
        majorTitles: "4 WPBA World Championships, 11 WPBA National Championships",
        worldRanking: "Longest-reigning women's world #1",
        records: "Most WPBA titles, Fastest to reach 50 titles"
    }
]
    },
    {
        id: "badminton",
        name: "Badminton",
        icon: "table-tennis-paddle-ball",
        image: "https://assets.superblog.ai/site_cuid_clr6oh1no0006rmr89yhkxgu8/images/badminton-14280461280-1721457562607-compressed.jpg",
        description: "Badminton is a racket sport played using rackets to hit a shuttlecock across a net.",
        players: 1,
        teamGame: false,
        keywords: ["badminton", "shuttlecock", "singles", "doubles"],
        countries: ["China", "Indonesia", "Denmark", "Malaysia", "Japan", "South Korea", "India", "Thailand"],
        playersList: [
            {
        name: "Lin Dan",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWwohjLp1-vWS8iqoc5cUtpw8ke-gYSIvGCQ&s",
        country: "China",
        sport: "Badminton",
        achievements: "2-time Olympic gold medalist (2008, 2012), 5-time World Champion, First men's singles player to complete 'Super Grand Slam'",
        description: "Lin Dan is a Chinese former professional badminton player. He is a two-time Olympic champion, five-time World Champion, and six-time All England Champion. Widely considered the greatest badminton player of all time, he is the first and only player to complete the 'Super Grand Slam'.",
        careerSpan: "2000-2020",
        majorTitles: "2 Olympic Golds, 5 World Championships, 6 All England",
        worldRanking: "World #1 for 239 weeks",
        records: "First Super Grand Slam, Most World Championships"
    },
    {
        name: "Lee Chong Wei",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtKCigwPVpBO14jqt15GRHkMdMwxdEW0YW9Q&s",
        country: "Malaysia",
        sport: "Badminton",
        achievements: "3-time Olympic silver medalist, Former world #1 for 349 weeks, 69 BWF titles",
        description: "Lee Chong Wei is a Malaysian former professional badminton player. As a singles player, Lee was ranked first worldwide for 349 weeks, including a 199-week streak from 2008 to 2012. He is the third Malaysian player after Rashid Sidek and Roslin Hashim to achieve such a ranking.",
        careerSpan: "2000-2019",
        majorTitles: "69 BWF titles, 3 Olympic Silvers",
        worldRanking: "World #1 for 349 weeks (record)",
        records: "Longest streak as world #1 (199 weeks), Most BWF Superseries titles"
    },
    {
        name: "Carolina Marín",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6yxvQgJIMm7S0iVeLTkGlUhnXMmaAp5Hquw&s",
        country: "Spain",
        sport: "Badminton",
        achievements: "Olympic gold medalist (2016), 3-time World Champion, European Champion 6 times",
        description: "Carolina Marín is a Spanish professional badminton player. She is the first Spanish player to become world champion and Olympic champion in badminton. Marín is known for her aggressive playing style and powerful smashes.",
        careerSpan: "2009-Present",
        majorTitles: "Olympic Gold (2016), 3 World Championships, 6 European Championships",
        worldRanking: "Former World #1",
        records: "First non-Asian Olympic gold medalist, Most European Championships"
    }
    ],
    },
    {
        id: "swimming",
        name: "Swimming",
        icon: "person-swimming",
        image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Swimming is an individual or team racing sport that requires the use of one's entire body to move through water.",
        players: 1,
        teamGame: false,
        keywords: ["swimming", "pool", "freestyle", "butterfly", "backstroke"],
        countries: ["United States", "Australia", "China", "Russia", "Japan", "Germany", "Great Britain", "France"],
        playersList: [
            {
        name: "Michael Phelps",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGr3yDqsTm9i4r_OrZVFFxQYCSIC-dXKvuLg&s",
        country: "United States",
        sport: "Swimming",
        achievements: "23 Olympic gold medals (most all-time), 39 world records, 8 gold medals at 2008 Beijing Olympics",
        description: "Michael Phelps is an American former competitive swimmer. He is the most successful and most decorated Olympian of all time with a total of 28 medals. Phelps also holds the all-time records for Olympic gold medals, Olympic gold medals in individual events, and Olympic medals in individual events.",
        careerSpan: "2000-2016",
        majorTitles: "23 Olympic Golds, 26 World Championship golds",
        worldRanking: "Most decorated Olympian in history",
        records: "Most Olympic golds (23), Most Olympic medals (28)"
    },
    {
        name: "Katie Ledecky",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQUYmeWu3_0mHOTTvsIVo4ErdTVFej8pHukg&s",
        country: "United States",
        sport: "Swimming",
        achievements: "7 Olympic gold medals, 15 world championship gold medals, World record holder in 800m and 1500m freestyle",
        description: "Katie Ledecky is an American competitive swimmer. She is the world record holder in the women's 800-meter and 1500-meter freestyle (both long course and short course). She has won seven Olympic gold medals and 15 world championship gold medals, the most in history for a female swimmer.",
        careerSpan: "2012-Present",
        majorTitles: "7 Olympic Golds, 15 World Championship golds",
        worldRanking: "World #1 in distance freestyle",
        records: "World records in 800m, 1500m freestyle, Most world championship golds by female"
    },
    {
        name: "Ian Thorpe",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcCowNsueHKTBNo1fXFkUGwzRDgH2Reh1TYQ&s",
        country: "Australia",
        sport: "Swimming",
        achievements: "5 Olympic gold medals, 11 world championship gold medals, First person to win six gold medals at a single World Championship",
        description: "Ian Thorpe is an Australian former swimmer who specialized in freestyle, but also competed in backstroke and individual medley. He has won five Olympic gold medals, the most won by any Australian, and with three gold and two silver medals, was the most successful athlete at the 2000 Summer Olympics.",
        careerSpan: "1997-2006, 2011-2012",
        majorTitles: "5 Olympic Golds, 11 World Championship golds",
        worldRanking: "Former World #1 in multiple events",
        records: "Most gold medals at 2001 World Championships (6)"
    }
        ]
    }
];


// Add playersList to all sports that don't have it
sportsData.forEach(sport => {
    if (!sport.playersList) {
        sport.playersList = [
            {
                name: "Top Player 1",
                image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
                country: "Various",
                sport: sport.name,
                achievements: "Multiple championships and awards",
                description: `One of the greatest ${sport.name} players of all time with numerous achievements.`,
                careerSpan: "2000-Present",
                majorTitles: "Multiple championships",
                worldRanking: "World #1 or top ranked",
                records: "Multiple world records and achievements"
            },
            {
                name: "Top Player 2",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
                country: "Various",
                sport: sport.name,
                achievements: "Championship titles and awards",
                description: `A legendary ${sport.name} player known for exceptional skill and dedication.`,
                careerSpan: "1995-2015",
                majorTitles: "Championship titles",
                worldRanking: "Former World #1",
                records: "Notable records and achievements"
            }
        ];
    }
});