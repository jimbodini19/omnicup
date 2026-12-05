const LEAGUE_DATA = {
  results: {
    "Matt Fuller": {"1.01":30,"2.12":80,"3.01":30,"4.12":0,"5.01":0,"8.12":0,"15.01":20,"16.12":0,"17.01":0,"18.12":0,"19.01":0,"20.12":0},
    "Patrick Blaney": {"1.02":50,"2.11":30,"3.02":30,"5.02":20,"6.11":20,"9.02":0,"10.11":0,"11.02":0,"12.11":0,"13.02":0,"14.11":20,"15.02":0,"16.11":0,"18.11":0,"19.02":0,"20.11":0},
    "Anthony Swope": {"1.03":30,"2.10":30,"3.03":50,"8.10":0,"10.10":0,"11.03":0,"12.10":30,"13.03":0,"14.10":0,"15.03":0,"16.10":0,"17.03":0,"18.10":0,"19.03":20,"20.10":0},
    "Jeff Schieber": {"1.04":80,"2.09":0,"3.04":30,"4.09":0,"5.04":20,"6.09":50,"8.09":0,"9.04":0,"10.09":0,"12.09":0,"13.04":0,"14.09":0,"15.04":0,"17.04":0,"18.09":0,"19.04":0},
    "Brian Hoders": {"1.05":80,"2.08":20,"3.05":0,"4.08":50,"5.05":0,"7.05":0,"8.08":0,"10.08":20,"11.05":20,"12.08":20,"13.05":20,"14.08":20,"15.05":0,"16.08":0,"17.05":0,"19.05":0,"20.08":0},
    "Art Cady": {"1.06":30,"2.07":30,"3.06":50,"6.07":0,"8.07":20,"9.06":0,"10.07":0,"11.06":0,"13.06":20,"14.07":0,"16.07":30,"18.07":0,"19.06":0,"20.07":0},
    "Jimmy Montchal": {"1.07":30,"2.06":30,"4.06":20,"5.07":0,"6.06":0,"8.06":0,"9.07":20,"10.06":0,"11.07":20,"12.06":20,"14.06":20,"15.07":0,"16.06":0,"17.07":0,"18.06":0,"19.07":0},
    "Gourav Patel": {"1.08":20,"2.05":80,"3.08":80,"5.08":0,"6.05":80,"7.08":0,"8.05":20,"9.08":20,"10.05":20,"12.05":20,"14.05":0,"16.05":0,"17.08":30,"18.05":0,"19.08":0,"20.05":0},
    "Brad Monachino": {"1.09":50,"2.04":20,"5.09":80,"6.04":0,"8.04":0,"9.09":0,"10.04":0,"11.09":80,"12.04":80,"13.09":0,"14.04":0,"15.09":0,"16.04":0,"19.09":0},
    "Dan Hatz": {"1.10":0,"4.03":30,"5.10":0,"6.03":0,"7.10":0,"8.03":0,"10.03":0,"11.10":0,"13.10":0,"14.03":20,"16.03":0,"17.10":20,"18.03":0,"19.10":0,"20.03":0},
    "Justin Beitlich": {"1.11":0,"2.02":30,"3.11":0,"4.02":0,"6.02":0,"8.02":20,"9.11":0,"10.02":0,"11.11":0,"12.02":0,"13.11":0,"14.02":0,"15.11":0,"16.02":0,"18.02":0,"19.11":0,"20.02":0},
    "Chris Frank": {"2.01":50,"3.12":30,"6.01":0,"7.12":0,"8.01":0,"9.12":0,"10.01":0,"11.12":0,"12.01":20,"13.12":0,"14.01":0,"15.12":0,"16.01":0,"17.12":20,"18.01":0,"19.12":0,"20.01":0}
  },
  asOf: "December 4, 2026",
  leagueKey: "blaney.patrick-e3dal5vw",
  sports: ["WBC","NCAAW","NCAAM","NCAAH","NBA","NHL","WC","PGA","MLB","NCAAF","NFL"],
  scored: ["WBC","NCAAW","NCAAM","NCAAH","NBA","NHL","WC","PGA","MLB"],
  live: ["NCAAF","NFL"],
  notes: {
    WC: "World Cup concluded July 2026. Not yet scored in the app, so results below reflect on-field outcomes."
  },
  eliminated: {
    "Netherlands": "Eliminated in the World Cup round of 32 (scored 0). Sport is now fully resolved.",
    "Spain": null, "England": null, "France": null, "Brazil": null, "Argentina": null,
    "Portugal": null, "Morocco": null, "Italy": null, "Belgium": null, "Croatia": null,
    "Ecuador": null, "Mexico": null, "Norway": null, "USA": null, "Colombia": null,
    "Uruguay": null, "Germany": null, "Japan": null
  },
  standings: [
    {n:"Gourav Patel",   p:370, e:400,   s:{WBC:20,NCAAW:80,NCAAM:0, NCAAH:20,NBA:80,NHL:100,WC:20, PGA:20,MLB:30, NCAAF:0,NFL:0}},
    {n:"Brad Monachino", p:310, e:374.5, s:{WBC:80,NCAAW:50,NCAAM:20,NCAAH:80,NBA:0, NHL:0,  WC:0,  PGA:0, MLB:80, NCAAF:0,NFL:0}},
    {n:"Brian Hoders",   p:250, e:268.4, s:{WBC:20,NCAAW:20,NCAAM:80,NCAAH:40,NBA:20,NHL:50, WC:20, PGA:0, MLB:0,  NCAAF:0,NFL:0}},
    {n:"Art Cady",       p:180, e:237.5, s:{WBC:30,NCAAW:0, NCAAM:20,NCAAH:0, NBA:30,NHL:50, WC:50, PGA:0, MLB:0,  NCAAF:0,NFL:0}},
    {n:"Jeff Schieber",  p:180, e:207.8, s:{WBC:20,NCAAW:0, NCAAM:0, NCAAH:50,NBA:30,NHL:0,  WC:0,  PGA:80,MLB:0,  NCAAF:0,NFL:0}},
    {n:"Patrick Blaney", p:170, e:212.7, s:{WBC:50,NCAAW:0, NCAAM:20,NCAAH:0, NBA:20,NHL:0,  WC:30, PGA:30,MLB:20, NCAAF:0,NFL:0}},
    {n:"Anthony Swope",  p:160, e:217.1, s:{WBC:30,NCAAW:30,NCAAM:50,NCAAH:0, NBA:0, NHL:0,  WC:20, PGA:0, MLB:30, NCAAF:0,NFL:0}},
    {n:"Matt Fuller",    p:160, e:213.2, s:{WBC:0, NCAAW:50,NCAAM:0, NCAAH:0, NBA:0, NHL:0,  WC:110,PGA:0, MLB:0,  NCAAF:0,NFL:0}},
    {n:"Jimmy Montchal", p:160, e:198.1, s:{WBC:20,NCAAW:0, NCAAM:30,NCAAH:20,NBA:20,NHL:30, WC:0,  PGA:0, MLB:40, NCAAF:0,NFL:0}},
    {n:"Chris Frank",    p:120, e:170.3, s:{WBC:0, NCAAW:0, NCAAM:0, NCAAH:30,NBA:50,NHL:20, WC:0,  PGA:20,MLB:0,  NCAAF:0,NFL:0}},
    {n:"Dan Hatz",       p:70,  e:128,   s:{WBC:0, NCAAW:0, NCAAM:50,NCAAH:0, NBA:0, NHL:0,  WC:0,  PGA:20,MLB:0,  NCAAF:0,NFL:0}},
    {n:"Justin Beitlich",p:50,  e:65.9,  s:{WBC:0, NCAAW:0, NCAAM:0, NCAAH:30,NBA:20,NHL:0,  WC:0,  PGA:0, MLB:0,  NCAAF:0,NFL:0}}
  ],
  books: {
    "Matt Fuller": {slot:1, picks:"NCAAW^UConn Huskies;WC^Spain;WC^England;PGA^Jon Rahm;NCAAM^Iowa State Cyclones;NCAAF^Alabama Crimson Tide;NFL^Baltimore Ravens;NHL^Dallas Stars;NFL^Houston Texans;NFL^Indianapolis Colts;NCAAF^Arizona State Sun Devils;NFL^Pittsburgh Steelers;NFL^Atlanta Falcons;NCAAF^Tennessee Volunteers;NCAAW^Duke Blue Devils;PGA^Patrick Reed;MLB^Arizona Diamondbacks;WBC^Panama;NBA^Phoenix Suns;NCAAH^Saint Thomas"},
    "Patrick Blaney": {slot:2, picks:"WBC^USA;PGA^Rory McIlroy;WC^France;NCAAF^Oregon Ducks;NBA^Detroit Pistons;MLB^Atlanta Braves;NFL^Detroit Lions;NFL^Cincinnati Bengals;NHL^Florida Panthers;MLB^Texas Rangers;NCAAM^BYU Cougars;NCAAM^Virginia Cavaliers;NCAAH^Providence;NCAAM^Tennessee Volunteers;PGA^Robert MacIntyre;NBA^Golden State Warriors;NCAAF^Clemson Tigers;PGA^Russell Henley;NCAAM^Vanderbilt Commodores;NCAAW^Kentucky Wildcats"},
    "Anthony Swope": {slot:3, picks:"MLB^Los Angeles Dodgers;NCAAW^Texas Longhorns;NCAAM^Connecticut Huskies;NFL^New England Patriots;NCAAF^USC Trojans;NCAAF^Miami Hurricanes;NFL^Los Angeles Chargers;NCAAM^Michigan State Spartans;NFL^Jacksonville Jaguars;PGA^Jordan Spieth;NCAAH^Boston College;WBC^Italy;NBA^Charlotte Hornets;NCAAM^Kentucky Wildcats;WBC^Cuba;NCAAH^Connecticut;MLB^Cincinnati Reds;PGA^Joaquin Niemann;WC^Morocco;NHL^Toronto Maple Leafs"},
    "Jeff Schieber": {slot:4, picks:"PGA^Scottie Scheffler;NHL^Tampa Bay Lightning;NBA^Cleveland Cavaliers;NHL^Edmonton Oilers;WBC^Puerto Rico;NCAAH^Wisconsin;NFL^Green Bay Packers;NCAAM^Texas Tech Red Raiders;MLB^Detroit Tigers;NCAAH^Penn St.;NFL^Dallas Cowboys;MLB^Kansas City Royals;WC^Italy;NCAAM^Alabama Crimson Tide;NCAAH^Cornell;NCAAF^Missouri Tigers;NCAAW^Louisville Cardinals;NCAAW^Maryland Terrapins;NCAAM^Saint Mary's Gaels;NCAAF^South Carolina Gamecocks"},
    "Brian Hoders": {slot:5, picks:"NCAAM^Michigan Wolverines;NCAAH^Michigan St.;WC^Brazil;NHL^Vegas Golden Knights;PGA^Tommy Fleetwood;NFL^Chicago Bears;MLB^Chicago Cubs;NCAAM^Nebraska Cornhuskers;NCAAF^Oklahoma Sooners;NBA^Los Angeles Lakers;NCAAW^Michigan Wolverines;WBC^Korea;NCAAH^Minnesota-Duluth;WC^Belgium;NCAAH^Boston University;NHL^Utah Mammoth;WBC^Colombia;NCAAF^Washington Huskies;WBC^Israel;NHL^Columbus Blue Jackets"},
    "Art Cady": {slot:6, picks:"NBA^Oklahoma City Thunder;WBC^Dominican Republic;WC^Argentina;NCAAF^Indiana Hoosiers;NFL^Kansas City Chiefs;MLB^Toronto Blue Jays;NFL^San Francisco 49ers;NCAAM^Purdue Boilermakers;MLB^Houston Astros;NCAAW^Vanderbilt Commodores;NCAAM^Arkansas Razorbacks;NFL^Tampa Bay Buccaneers;NHL^Buffalo Sabres;WC^Croatia;NCAAF^Auburn Tigers;NHL^Montreal Canadiens;NCAAF^BYU Cougars;WC^Ecuador;PGA^Matt Fitzpatrick;NCAAH^Massachusetts"},
    "Jimmy Montchal": {slot:7, picks:"NHL^Colorado Avalanche;NCAAM^Arizona Wildcats;NCAAF^Georgia Bulldogs;MLB^New York Yankees;NCAAW^LSU Tigers;NBA^Houston Rockets;NCAAF^Texas A&M Aggies;WC^Netherlands;NCAAH^Quinnipiac;PGA^Hideki Matsuyama;WBC^Canada;NBA^Philadelphia 76ers;NCAAF^Michigan Wolverines;MLB^San Diego Padres;NCAAM^Louisville Cardinals;WBC^Netherlands;NCAAH^Dartmouth;NHL^Pittsburgh Penguins;NHL^New York Islanders;NFL^Cleveland Browns"},
    "Gourav Patel": {slot:8, picks:"WBC^Japan;NCAAW^UCLA Bruins;NHL^Carolina Hurricanes;NFL^Buffalo Bills;WC^Portugal;NBA^New York Knicks;MLB^Boston Red Sox;NHL^Minnesota Wild;NCAAH^Western Michigan;PGA^Justin Rose;NFL^Washington Commanders;WC^Norway;NCAAF^Florida Gators;MLB^San Francisco Giants;NCAAF^Penn State Nittany Lions;PGA^Chris Gotterup;MLB^Cleveland Guardians;NHL^Ottawa Senators;NCAAH^Maine;NCAAM^Saint Louis Billikens"},
    "Brad Monachino": {slot:9, picks:"NCAAW^South Carolina Gamecocks;NCAAM^Duke Blue Devils;NFL^Los Angeles Rams;NCAAF^Texas Longhorns;WBC^Venezuela;WBC^Mexico;NCAAF^Texas Tech Red Raiders;MLB^Philadelphia Phillies;NBA^Orlando Magic;PGA^Viktor Hovland;NCAAH^Denver;MLB^Milwaukee Brewers;WC^Mexico;NCAAM^North Carolina Tar Heels;NHL^Washington Capitals;PGA^Shane Lowry;NFL^Carolina Panthers;NCAAF^Utah Utes;PGA^Will Zalatoris;NCAAF^SMU Mustangs"},
    "Dan Hatz": {slot:10, picks:"NBA^Denver Nuggets;NCAAF^Ohio State Buckeyes;NFL^Seattle Seahawks;NCAAM^Illinois Fighting Illini;PGA^Bryson Dechambeau;MLB^Seattle Mariners;NCAAM^Kansas Jayhawks;MLB^New York Mets;NCAAF^Mississippi;PGA^Justin Thomas;NCAAW^Iowa Hawkeyes;NCAAF^Iowa Hawkeyes;NHL^Los Angeles Kings;NCAAM^Iowa Hawkeyes;NFL^New York Giants;NCAAM^Wisconsin Badgers;PGA^Cameron Young;WBC^Chinese Taipei;WC^Japan;NCAAH^Harvard"},
    "Justin Beitlich": {slot:11, picks:"NBA^Boston Celtics;NCAAH^Michigan;NCAAM^Florida Gators;NCAAM^Houston Cougars;NFL^Denver Broncos;NCAAM^Gonzaga Bulldogs;NFL^Minnesota Vikings;NBA^Minnesota Timberwolves;MLB^Baltimore Orioles;WC^USA;NHL^Detroit Red Wings;NCAAM^St. John's Red Storm;NCAAW^Oklahoma Sooners;WC^Colombia;WC^Uruguay;NBA^Los Angeles Clippers;NCAAF^TCU Horned Frogs;NCAAM^Miami Redhawks;WBC^Great Britain;PGA^Jason Day"},
    "Chris Frank": {slot:12, picks:"NCAAF^Notre Dame Fighting Irish;NBA^San Antonio Spurs;NCAAH^North Dakota;NCAAF^LSU Tigers;NFL^Philadelphia Eagles;WC^Germany;PGA^Xander Schauffele;PGA^Collin Morikawa;PGA^Ludvig Aberg;PGA^Brooks Koepka;PGA^Tyrrell Hatton;PGA^Wyndham Clark;PGA^Patrick Cantlay;PGA^Sungjae Im;PGA^Tony Finau;NCAAM^Texas A&M Aggies;NHL^Philadelphia Flyers;NCAAW^Syracuse Orange;MLB^Minnesota Twins;WBC^Brazil"}
  }
};
