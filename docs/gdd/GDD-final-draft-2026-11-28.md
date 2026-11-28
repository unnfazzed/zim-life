# Zim Life --- Game Design Document (Final Draft)

Nov 28, 2026 · \@Shepherd Mahupa

Zim Life is a free, multiplayer browser life simulator set in Harare,
narrated by Mai, with LyniaGo as its transport, delivery and wallet
partner. This is the final draft of the complete game design: every
decision, mechanic, storyboard and idea agreed so far, plus what was
removed, what is parked for later and what is still open. It is the
single reference for the visual design stage.

## Concept

Zim Life is a free, multiplayer browser life simulator set in Harare:
players draw a starting life, work, pay rent, survive load-shedding and
socialise with thousands of other real players.

It follows the Lagos Life formula --- The Sims gameplay, a local city
instead of a made-up suburb, live multiplayer --- and wins on how
Zimbabwean it feels, not on a new mechanic.

-   Browser and phone first, no download, opens from a WhatsApp link

-   In-game money is fictional (called \"Zimcoins\"), never cashable;
    18+ only

## Story: Mai\'s Messages

Zim Life is an open sandbox (\"Everyone comes to Harare to make it. Few
do.\"), narrated by Mai, your mother back home, through WhatsApp-style
messages on your in-game phone.

Mai is the tutorial, the comedy and the conscience: she reminds you
about rent, asks for money for relatives, brags about you to the
village, and worries when things go wrong. Her messages are English with
Shona phrases; a Ndebele version comes later.

**Mai\'s opening message, by starting life:**

  -----------------------------------------------------------------------
  Starting life        Mai\'s first message
  -------------------- --------------------------------------------------
  Mbinga               \"Mwanangu, the whole village is talking about
                       your car. Where is this money coming from? Don\'t
                       forget your mother.\"

  Uptown Kid           \"Your father says no more allowance. You must
                       earn your own money now. I believe in you.\"

  Diasporan            \"Welcome home! Your aunt needs school fees, your
                       cousin wants a phone, and the church is building a
                       hall\...\"

  UZ Student           \"Study hard. Fees are due. Don\'t spend it at the
                       bhawa.\"

  Graduate, No Job     \"Mrs Moyo\'s son got a job at the bank. Have you
                       sent your CV today?\"

  Mbare Vendor         \"The radio says council is coming to Mbare. Watch
                       your stock.\"

  Hwindi               \"Your voice is gone from shouting at Copacabana.
                       Rest, eat sadza.\"

  Ghetto Yut           \"I have nothing to send you, but I am praying.
                       One day you will build us a house.\"
  -----------------------------------------------------------------------

**What Mai sends during play:**

-   **Reminders:** rent due, eat something, go to church on Sunday

-   **Requests:** money for relatives, groceries sent home through
    LyniaGo

-   **Reactions:** pride at promotions and new houses, worry at
    evictions and collapses

-   **Gossip:** what other players\' families are saying, the December
    countdown

Players reply with choices (send money, promise later, ignore). Choices
move a **Mai Bond** meter, which counts toward the December Homecoming.

## Season 1: December Homecoming

The first season ends with a city-wide trip kumusha in real-world
December, where every player\'s village judges what they achieved in
Harare.

1.  **The season runs** for real-world weeks leading into December;
    Mai\'s messages count down (\"Only 3 weeks to Christmas. What will
    you bring home?\").

2.  **Preparing:** players save Zimcoins, buy gifts and groceries, send
    items home through LyniaGo, and push building progress on Mai\'s
    house.

3.  **The trip:** in the final week everyone travels kumusha (Murehwa,
    Mutoko, Gutu, Masvingo, Chivhu, Buhera or Gokwe) by ZUPCO, LyniaGo
    kombi, LyniaGo luxury or LyniaGo Air; how you arrive counts.

4.  **The judgement:** a Homecoming Score from cash and gifts brought,
    Mai\'s house progress, Mai Bond and Respect.

5.  **The village reacts** with a shareable card at one of four levels,
    from \"Uchauya gore rinouya\" (try again next year) to \"Mwana wedu
    akabudirira!\" (our child has made it).

6.  **New year:** Season 2 starts in January; houses, skills and jobs
    carry over, while the Homecoming Score and Respect reset.

**Why December:** it gives every player one shared goal, a big shareable
moment, and natural sponsor slots (festive groceries, drinks, airtime
and travel).

Later seasons can reuse the structure with other moments: Independence
Day in April, back-to-school in January, and the Home and Away diaspora
storyline once London and Johannesburg are playable.

## Starting lives

Every new player gets a random draw, not a choice, so rare results like
Mbinga become screenshots people share. Eight lives ship at launch; odds
add up to 100%.

  -----------------------------------------------------------------------------
  Starting    Odds   Cash      Home         Advantage        Struggle
  life                                                       
  ----------- ------ --------- ------------ ---------------- ------------------
  Mbinga      2%     Very high Borrowdale   Flashy car,      Spends fast, loses
                               Brooke       followers,       respect if he
                               mansion      social and bhawa stops showing off,
                                            bonus            \"friends\" always
                                                             asking

  Uptown Kid  3%     Very high Borrowdale   Car, family      Pays premium
                                            connections (old prices, no street
                                            money)           knowledge

  Diasporan   8%     High      Avondale     Strong currency  Family keeps
                                                             asking for money

  UZ Student  17%    Low       UZ hostel    Learns skills    Fees to pay
                               (Manfred,    faster           
                               New Complex                   
                               or Swinton)                   

  Graduate,   17%    Low       Parents\'    Unlocks office   Rejected
  No Job                       house, Glen  jobs             applications
                               View                          

  Mbare       20%    Low       Mbare        Discounted stock Council raids
  Vendor                                                     

  Hwindi      17%    Low       Budiriro     Cheap kombi      Long shifts drain
                                            travel, knows    energy
                                            every route      

  Ghetto Yut  16%    Very low  Matapi       Respect in the   Starts with almost
                               flats, Mbare ghetto           nothing
  -----------------------------------------------------------------------------

**Black tax:** Graduates (No Job), hustlers (Mbare Vendor, Hwindi,
Ghetto Yut) and UZ Students get regular money requests from family
through Mai (\"Sekuru varwara\", school fees for a cousin, groceries for
home), just like Diasporans. Paying raises the Family energy and Mai
Bond; ignoring them lowers both.

Held for the first update (new lives give players a reason to come
back):

-   **Makorokoza** --- gold panner, rural start, random cash; chance of
    a big strike, can lose everything

-   **Money Changer** --- Southerton, medium cash, better exchange
    rates, police raids; check sponsor sensitivity before adding

## Mbinga vs Uptown Kid

Both start rich, so they play as opposites: Uptown Kid is quiet old
family money; Mbinga is loud new money nobody can explain.

-   **Respect meter (Mbinga only):** rises only when he spends in public
    --- buying rounds at the bhawa, expensive outfits, sponsoring a
    braai. Stop showing off and it falls.

-   **\"Where did the money come from?\" event:** his money source can
    dry up without warning, dropping him from the mansion to Mbare.

-   **Rarest draw at 2%**, so landing it is a moment worth posting.

**The unpaid tab:** an Mbinga\'s tab at an uptown bar grows with every
round he buys. If his money runs out before he pays, the bouncer calls
the police: a night in the cells at Charge Office, a missed day, the tab
plus a fine, and a Harare Gossip headline (\"Borrowdale Mbinga bought
rounds all night, then couldn\'t pay the tab\"). Friends can pay to get
him out. Headlines say \"an uptown bar\", not the real bar\'s name, so
partner venues aren\'t embarrassed.

## First session storyboard

The first 10 minutes must hook the player, produce a shareable moment
and teach the core loop without a tutorial screen.

1.  **Open the link** from WhatsApp or TikTok; enter a name, choose male
    or female, pick a look.

2.  **Draw your life:** spinning cards land on one of the 8 starting
    lives; result card with odds and a Share button.

3.  **Wake up at home** (room, flat or mansion by starting life); a
    WhatsApp-style message from Mai (mum): \"Wakadii? Don\'t forget rent
    is due Friday.\"

4.  **First need:** hunger is low; walk to a tuckshop, buy bread, get
    change in sweets (the change problem, first laugh).

5.  **First trip:** go to Copacabana; choose ZUPCO (cheap, slow queue)
    or a LyniaGo kombi (bid a fare).

6.  **First shift:** the starting life\'s default job (Hwindi works a
    kombi, Vendor sets up at Mbare, Graduate drops CVs in the CBD).

7.  **First event:** evening load-shedding; can\'t cook, so order sadza
    through the LyniaGo app and watch a rider deliver it.

8.  **First social:** other players at the bhawa or braai spot; a prompt
    to join or start a mukando.

9.  **Sleep;** next morning shows Day 2 goals and the life goal for
    their starting life, plus the first lesson on inflation: bread at
    the tuckshop costs a little more than yesterday, and Mai warns,
    \"Mwanangu, prices go up every week. Money that sits loses value.
    Buy land.\".

## Storyboards: a day, a week, a season

These show how all the systems fit together in play. One game hour is
one real minute, so a full day is 24 minutes.

### A day (24 real minutes)

  ------------------------------------------------------------------------
  Game time  What happens                          Systems in play
  ---------- ------------------------------------- -----------------------
  06:00      Wake up; Mai\'s morning message;      Mai, energies
             Hunger and Rest checked               

  06:30      Breakfast: cook (if there\'s power),  Food, change problem,
             tuckshop bread with change in sweets, load-shedding
             or a LyniaGo order                    

  07:00      Rush hour at Copacabana: ZUPCO queue, Getting around, fuel
             LyniaGo kombi (\"2 vasara,            
             handei!\"), taxi or own car           

  08:00      Shift job, gig or hustle; vendors set Jobs, council raids
             up at Mbare (raid tip-offs in Harare  
             Gossip)                               

  12:00      Lunch: Mai Chipo\'s, Sadza Republic,  Food, Social
             campus canteen or LyniaGo             

  13:00      Back to work, side hustle, lectures   Jobs, UZ, investing
             at UZ, or checking investments        

  17:00      Load-shedding in some areas; gas,     Power and water
             solar or a LyniaGo order              

  18:00      Investment payouts land; landlord\'s  Investing, lodger life
             gate closes for lodgers               

  19:00      Night out: braai spot, bar, house     Town life, Social
             party, live show; entry fees, 20%     ladder
             uptown tip, song bidding              

  22:00      Home before trouble: unpaid tabs,     Bar tabs, landlord
             noise complaints, babalaz risk        rules

  23:00      Sleep; Rest restores                  Rest
  ------------------------------------------------------------------------

### A week

  -----------------------------------------------------------------------
  Day               What happens
  ----------------- -----------------------------------------------------
  Monday            City-wide inflation banner and the price of bread;
                    Harare Gossip\'s weekly price index; the Mayor\'s
                    project for the week

  Every 5 days      Rent due (no warning); shift workers\' payday

  Weekdays          Work, lectures, hustles, raids, events
                    (load-shedding, water cuts, funerals, family
                    requests)

  Friday            Uptown bars and K6 fill up; unpaid-tab arrests at
                    Charge Office

  Saturday          Braais at Mereki and KwaFatso, weddings, Donnybrook
                    race day, weekend live shows, derby day at Rufaro

  Sunday            Christ is King Church service and tithe; Lake Chivero
                    getaways

  End of week       Harare Rich List, Most Wanted board, who\'s dating
                    who
  -----------------------------------------------------------------------

### A season (ending in December Homecoming)

1.  **Start:** Freshers\' week at UZ; prices rebased; new limited items
    in the shop

2.  **Early:** players settle in, take jobs, join mukandos, buy first
    assets

3.  **Mid-season:** UZ SRC and Harare Mayor elections; E-Kreator appears
    with its 30% weekly promise

4.  **Late season:** E-Kreator collapses; Mai\'s December countdown
    starts; players save, buy gifts, send groceries home

5.  **Final week:** everyone travels kumusha (Murehwa, Mutoko, Gutu,
    Masvingo, Chivhu, Buhera, Gokwe); arrival by ZUPCO, Hilux or LyniaGo
    Air counts

6.  **Homecoming judgement:** village reactions from \"Uchauya gore
    rinouya\" to \"Mwana wedu akabudirira!\"; shareable cards

7.  **New season:** homes, assets, skills and jobs carry over;
    Homecoming score and Respect reset

## Storyboards: life arcs and key moments

### How each starting life typically plays

  ---------------------------------------------------------------------------
  Starting    Opening          Climb              Typical        Life goal
  life                                            setback        
  ----------- ---------------- ------------------ -------------- ------------
  Mbinga      Borrowdale       Uptown bars, pool  Money dries    Stay the
              Brooke mansion,  braais, boats,     up; unpaid tab most
              flashy car,      Donnybrook, a      and a night at respected
              \"Where is this  private island     Charge Office  person in
              money coming                                       the city for
              from?\"                                            30 days

  Uptown Kid  Borrowdale,      First real job,    No street      Earn your
              allowance cut    golf networking,   sense;         own money
              off              first rental       overpays       without
                               property           everywhere     family help

  Diasporan   Avondale, strong Buys a stand,      Black tax      Build Mai a
              currency, family builds Mai a house drains savings house
              queue at the                                       
              door                                               

  UZ Student  Manfred, New     Campus hustles,    Fees not paid, Graduate and
              Complex or       CBD remote work,   no exams;      land a CBD
              Swinton hostel,  laptop and phone   caught doing   job
              fees due         upgrades, SRC run  others\'       
                                                  assignments    

  Graduate,   Parents\' house  Who-you-know job,  Rejections;    Get hired,
  No Job      in Glen View,    promotions, first  retrenchment   then
              CVs everywhere   car                               promoted

  Mbare       Mbare stall,     Rents a shop, then Council raids; Own a shop
  Vendor      discounted stock owns one           tenants of     
                                                  other          
                                                  landlords      

  Hwindi      Budiriro, kombi  Licence, taxi      Long shifts,   Run your own
              rank shouts      driving, own       camera fines,  LyniaGo taxi
                               LyniaGo taxi       raids          service
                               service                           

  Ghetto Yut  Matapi flats,    Porter, Mbare      Council takes  Build your
              almost no money  security, rider,   over the stand own house on
                               peri-urban stand                  a stand
                               from a sabhuku,                   
                               rooms to let                      
  ---------------------------------------------------------------------------

### Key moments

**The unpaid tab:** Mbinga at an uptown bar buys rounds; every purchase
adds the 20% tip; the tab passes his balance; the bouncer calls the
police; a night at Charge Office; morning release seen by kombi
passengers at the Charge Office rank; Harare Gossip: \"Borrowdale Mbinga
bought rounds all night, then couldn\'t pay the tab.\"

**The council takeover:** Ghetto Yut buys a cheap Ziko stand from a
sabhuku with only a letter; builds walls and a roof over several weeks;
tries to sell to fund a shop; council declares the land irregular; land
and house are lost; Harare Gossip: \"Ziko homeowner told: this land was
never yours.\" Lesson: pay for a council check.

**Roora and wedding:** a couple reaches partner level; Mai: \"Ucharoora
riini mwanangu?\"; the family sends negotiators; Zimcoins and cattle are
paid; a wedding event with friends invited; a shared house; Mai:
\"Ndaakuda muzukuru.\"

**E-Kreator rise and collapse:** flashy adverts promise 30% a week;
early joiners are paid and celebrated in Harare Gossip; recruitment
bonuses spread it through mukandos; deposits slow; the app goes offline
and the boss \"relocates to Dubai\"; late joiners lose everything; Mai:
\"I told you.\"

**December Homecoming:** a countdown from Mai; groceries sent through
LyniaGo; travel kumusha by ZUPCO, Hilux or LyniaGo Air; the village
counts cash, gifts, Mai\'s house progress, Mai Bond and Respect; a
result card from \"Uchauya gore rinouya\" to \"Mwana wedu akabudirira!\"

**Harare Mayor election:** Big name players pay to run; billboards and
rallies at Copacabana and Mbare; promises are city projects (potholes,
water, markets); every player votes; the winner picks one project a
week; Harare Gossip tracks promises kept.

**Donnybrook race day:** pay the entry fee; supercars line up; a short
driving challenge decides the race; the winner sprays champagne at the
trackside bar; Harare Gossip: \"Highfield taxi owner beats Borrowdale
Mbinga\'s supercar.\"

**Eviction for noise:** a house party in a rented room; landlord:
\"Musaite noise umo!\"; a second party brings eviction; furniture moves
to storage; Harare Gossip reports it.

**UZ graduation:** fees cleared, exams passed, attachment done; cap and
gown; family arrives; Mai: \"Mwana wedu akabudirira!\"; a shareable
card; office jobs unlock.

**Shopping in Mbare without security:** a player skips the security fee
to save Zimcoins; part of the shopping is stolen before the kombi; next
time they pay, or come back with a Ghetto Yut friend who knows the
place.

## Time, needs and money

One game hour is one real minute, so a game day is 24 minutes; the city
shares one day/night clock, but your needs drain only while you are
online.

**Core loop:** wake up, meet needs, travel, work, earn, spend,
socialise, sleep. Each day moves you toward rent, and each week toward
your life goal.

**Energies (0--100):**

  ----------------------------------------------------------------------------
  Energy      Drops from       Restored by       At zero           Status
  ----------- ---------------- ----------------- ----------------- -----------
  Hunger      Time, work       Cooking,          Collapse, clinic  Confirmed
                               canteens, LyniaGo fee               
                               orders                              

  Rent        Counts down      Paying rent       Penalty, then     Confirmed
              every 5 days                       down a housing    
                                                 tier              

  Social      Being broke,     Spending in       Locked out of     Confirmed
  ladder      missed rent,     public, events,   jobs, places and  
  (Respect)   unpaid fines     good looks, homes dating            
                               and cars                            

  Church      A week without   Sunday service,   No blessing; Mai  Confirmed
              church           tithe             worries           

  Rest        Work, travel,    Sleep, chalets    Late for work,    Suggested
              parties                            slow              
              (babalaz)                                            

  Family      Ignoring Mai\'s  Sending money and Mai Bond falls,   Suggested
  (black tax) and relatives\'  groceries,        low Homecoming    
              requests         visiting kumusha  score             

  Data        Phone use:       Buying bundles    No orders or chat Suggested
              LyniaGo, chat,                     beyond people     
              Harare Gossip                      nearby            

  Power and   Load-shedding,   ZESA tokens,      Can\'t cook,      Suggested
  water       water cuts       solar, gas,       bathe or charge   
                               borehole, tank                      

  Hygiene     Time, work       Bathing (needs    Social ladder     Suggested
                               water)            penalty           
  ----------------------------------------------------------------------------

**Respect opens doors:** social standing decides what you can get. Low
Respect locks you out of better jobs, places and people.

  ------------------------------------------------------------------------
  Respect level   Score     What it unlocks
  --------------- --------- ----------------------------------------------
  Nobody          0--19     Hustle jobs, kombis, township bhawas, hostel
                            and lodger rooms

  Known           20--39    Shift jobs (shop, cook, security), joining a
                            mukando, dating

  Respected       40--59    Office and call-centre jobs, middle-tier
                            rentals, lay-by at the furniture shop, Ligi

  Big name        60--79    Bank and civil-service jobs, uptown rentals,
                            uptown bars, running for UZ SRC, hiring other
                            players

  Mbinga level    80--100   Luxury chauffeur and LyniaGo Air jobs,
                            Borrowdale houses, invite-only pool braais
  ------------------------------------------------------------------------

**Always a way up:** hustle jobs never need Respect, and players raise
it by paying rent and fines on time, going to church, helping at
funerals, hosting events, keeping a job, and being seen in good clothes
and a good home.

**Eating is a daily must:** hunger never stops, so every player has to
cook, buy food out, or order through LyniaGo, and each choice trades
money against time and energy.

  ------------------------------------------------------------------------
  Option          Cost                 Time and effort   Best when
  --------------- -------------------- ----------------- -----------------
  Cook at home    Cheapest: buy        Takes game time;  You have time and
                  mealie-meal, veg and needs power or    power
                  meat at a tuckshop   gas and a stove   
                  or Mbare                               

  Canteen or      Medium               Walk or kombi     You\'re out
  kitchen (Mai                         there             working or
  Chipo\'s, Sadza                                        studying
  Republic,                                              
  campus                                                 
  canteens)                                              

  Order on        Most expensive: food No effort; a      You\'re tired,
  LyniaGo         plus delivery fee,   rider brings it   it\'s
                  paid from the        to your door      load-shedding, or
                  LyniaGo Wallet                         you want good
                                                         food
  ------------------------------------------------------------------------

**Better food matters:** a plate of sadza fills you up; a good meal from
a restaurant on LyniaGo also restores some Energy and raises Social if
you eat with friends. Skip meals and hunger hits zero: you collapse and
pay at the clinic.

**Rent** is due every 5 days you play, with no warning: one day late
adds a 10% penalty, two days late moves you down one housing tier.

**Money:** \"Zimcoins\" (ZC), fictional and never cashable. Two ways to
pay:

-   **Cash:** no fees, but the change problem

-   **LyniaGo Wallet:** exact payments, small fee per transfer

**First-pass prices (to balance):**

  -----------------------------------------------------------------------
  Item                                               Cost (ZC)
  -------------------------------------------------- --------------------
  Bread at a tuckshop                                1

  Sadza at a kitchen                                 3

  ZUPCO trip                                         0.5

  LyniaGo kombi trip                                 1

  Daily WhatsApp bundle                              1

  ZESA tokens (a week)                               10

  Mbare lodger room (a week)                         40

  Avondale cottage (a week)                          250
  -----------------------------------------------------------------------

**Starting cash:** Ghetto Yut 15, Vendor/Hwindi/UZ Student/Graduate
60--100, Diasporan 1,500, Uptown Kid 5,000, Mbinga 10,000.

## Harare map and daily struggles

Launch with one city and 8--10 places everyone recognises; the struggles
are where the game feels Zimbabwean.

  -----------------------------------------------------------------------
  Place                     What happens there
  ------------------------- ---------------------------------------------
  Copacabana kombi rank     Main travel hub; other kombi ranks at Market
                            Square, 4th Street and Charge Office

  Mbare Musika              Vending, cheap food, side hustles

  CBD / Joina City          Office jobs

  Sam Levy\'s Village       Rich outings, status

  Township bhawa            Socialising, Mbinga\'s stage

  Braai spot                Group hangouts

  Church                    Sunday gatherings

  Your house                Mbare or Budiriro room, upgrading to
                            Avondale, then Borrowdale
  -----------------------------------------------------------------------

**Jobs:** hwindi, Mbare vendor, LyniaGo rider, call-centre agent,
teacher, CBD office worker --- each with different pay and energy cost.

**Daily struggles:**

-   ZESA load-shedding: no cooking or phone charging until power returns

-   Water cuts: queue at the borehole

-   Rent due every 5 days you play; late rent means a penalty, then
    moving down a housing tier

-   Kombi fares, plus a cheaper, riskier mushikashika option

-   Mobile-money charges on every transfer

**Shopping safely in Mbare:** when buying at Mbare Musika, players can
pay a local to watch their goods and walk them to the kombi.

-   **Pay for security:** a small fee and your goods are safe

-   **Skip it:** a chance that some of what you bought is stolen before
    you get home

-   **Locals know the place:** Ghetto Yuts and Mbare Vendors don\'t need
    security in Mbare, and a high Hustle skill lowers the risk for
    everyone

-   **A hustle job:** players with enough Respect in the ghetto can work
    as Mbare security and earn the fees

## Local names and slang

The real places, homes, food spots, slang and Mai\'s phrases used across
the game.

**Neighbourhoods (housing ladder):**

  --------------------------------------------------------------------------
  Tier         Areas                                 In the game
  ------------ ------------------------------------- -----------------------
  Ghetto       Mbare (Matapi flats), Highfield,      Cheapest rent, most
               Budiriro, Glen View, Kuwadzana,       Social, lodger life
               Warren Park                           

  Peri-urban   Epworth, Domboshava, Ziko, Harare     Cheapest stands to buy
               South                                 and build on; long
                                                     commutes

  Uptown       Avondale, Greendale, Marlborough, Mt  Expensive rent, more
               Pleasant, Highlands, Borrowdale,      Respect
               Borrowdale Brooke                     
  --------------------------------------------------------------------------

**Starting homes:** Ghetto Yut in the Matapi flats, Mbare; Hwindi in
Budiriro; Graduate, No Job at the parents\' house in Glen View.

**Food spots (fictional names, so no real business is named):** Mai
Chipo\'s Kitchen in Mbare (cheap sadza), Sadza Republic in the CBD
(lunch crowd), Kwa-Mai Tino tuckshop in every township.

**Slang for chat, Mai and Harare Gossip:**

  -----------------------------------------------------------------------
  Word                                 Meaning
  ------------------------------------ ----------------------------------
  Ndeipi                               What\'s up

  Sharp                                Fine, okay, all good

  Shamwari                             Friend

  Mudhara                              Old man, boss

  Mukoma / Sisi                        Older brother / sister, respectful
                                       address

  Mari                                 Money

  Kiya-kiya                            Hustling to get by

  Chikwereti                           Debt, buying on credit

  Zvakaoma                             It\'s tough

  Bhora                                Football

  Babalaz                              Hangover

  Mbinga, Hwindi, Mushikashika,        As used in the game
  Kumusha, Mukando                     
  -----------------------------------------------------------------------

**Mai\'s Shona phrases and what they trigger:**

  -----------------------------------------------------------------------
  Phrase              Meaning              Triggers
  ------------------- -------------------- ------------------------------
  Mwanangu            My child             Opens most of Mai\'s messages

  Wakadii?            How are you?         Daily check-in

  Ucharoora riini     When will you marry, Nudges the relationships and
  mwanangu?           my child?            roora path

  Ndaakuda muzukuru   I want a grandchild  Follow-up once you\'re married
                      now                  

  Sekuru varwara      Sekuru is sick       Request to send money or
                                           medicine through LyniaGo

  Pane hama yashaya,  A relative has died, Funeral event: contribute and
  huya ubate maoko    come and pay your    travel kumusha
                      respects             

  Namata mwanangu     Pray, my child       Sunday church reminder,
                                           comfort after bad days

  Uchauya gore        You\'ll come next    Low Homecoming result
  rinouya             year                 

  Mwana wedu          Our child has made   Top Homecoming result
  akabudirira!        it!                  
  -----------------------------------------------------------------------

Have a native Shona speaker check spelling before launch.

## Getting around

All private transport in Zim Life runs under LyniaGo and is booked in
the LyniaGo phone app; ZUPCO buses are the cheap public option, and
mushikashika the risky one.

  --------------------------------------------------------------------------------
  Mode           Brand       Cost      How it plays                  Jobs
  -------------- ----------- --------- ----------------------------- -------------
  Bus            ZUPCO       Lowest    Fixed routes, long queues,    None
                                       slow                          

  Mushikashika   Unbranded   Low       Cheap and fast, risk of a     None
                                       spot fine                     

  Kombi          LyniaGo     Low       Fixed routes from Copacabana  Driver,
                                                                     hwindi

  Bike           LyniaGo     Low       Fastest through traffic; also Rider
                                       carries deliveries            

  Taxi           LyniaGo     Medium    Door to door                  Driver

  Luxury         LyniaGo     High      Door to door, raises Respect  Chauffeur

  Air            LyniaGo     Very high Harare to new cities          Pilot, cabin
                                       (Bulawayo, Victoria Falls)    crew
                                       and diaspora routes           (late-game)
                                       (Johannesburg, London)        
  --------------------------------------------------------------------------------

Fares follow the real LyniaGo model: the player sets a price and drivers
or riders bid. Fuel price moves fares and driver earnings. Players can
own and run their own LyniaGo taxi service; kombis stay LyniaGo-run
(players work them as drivers and hwindis), and mushikashika can\'t be
owned.

## LyniaGo inside Zim Life

LyniaGo is the game\'s built-in delivery partner, in the way Chowdeck
appears as an app inside Lagos Life\'s simulated phone.

-   **App on the in-game phone:** order food, groceries, pharmacy and
    parcels; the player sets a price and riders bid, as in the real app.
    Useful in play --- order food during load-shedding, send gifts to
    friends\' houses.

-   **Rider job (bikes):** sign up, short in-game KYC, take live orders
    from players and computer customers; earn per delivery plus tips;
    upgrades for a better bike, fuel credit and insurance.

-   **Transport:** LyniaGo runs all kombis, taxis, bikes, luxury cars
    and planes, each with jobs (see Getting around).

-   **Real-world bridge:** 50 in-game deliveries unlocks a \"Ride for
    LyniaGo for real\" sign-up link; frequent in-game customers get a
    real first-order promo code.

Having LyniaGo as a live partner also gives Zim Life a ready pitch for
other advertisers (Econet, OK Zimbabwe, Chicken Inn, musicians).

## Jobs, skills and progression

Three kinds of work keep play varied: shifts you clock into, gigs you
actively play, and trading where you risk your own money.

  -------------------------------------------------------------------------
  Type    Examples             How it plays                  Pay (first
                                                             pass)
  ------- -------------------- ----------------------------- --------------
  Shift   Call centre,         Be at the workplace on time;  30--80 ZC a
          teacher, CBD office  paid at shift end             shift

  Gig     LyniaGo rider, taxi, Accept jobs in the app, drive 3--15 ZC a
          kombi driver, hwindi the route, get paid per trip  trip
                               plus tips                     

  Trade   Mbare vendor,        Buy stock, set a price, sell  Profit or loss
          cross-border trader  to players and computer       
          (later)              customers                     
  -------------------------------------------------------------------------

**Job directory:**

  ----------------------------------------------------------------------------
  Job           Where           Type       How you get it          Pay
  ------------- --------------- ---------- ----------------------- -----------
  Porter, car   Mbare, CBD,     Hustle     Always open, no         Very low
  washer, car   ranks                      requirements            
  guard,                                                           
  airtime                                                          
  seller                                                           

  Vendor        Mbare Musika    Trade      Buy stock and a stall   Profit or
                                           spot                    loss

  Hwindi        Kombi ranks     Gig        No requirements         Low

  LyniaGo rider Anywhere        Gig        Own or rent a bike,     Low to
                                           pass KYC                medium

  Builder       Peri-urban      Gig        No requirements; builds Low to
                stands                     other players\' houses  medium

  Security      Uptown          Shift      No requirements         Low
  guard                                                            

  Cook          Mai Chipo\'s    Shift      Short interview         Low
                Kitchen, Sadza                                     
                Republic                                           

  Shop          Supermarkets,   Shift      CV and interview        Low to
  assistant     CBD                                                medium

  Barber or     Salons          Shift or   Learn the skill on the  Medium
  hairdresser                   own        job                     
                                business                           

  DJ            Mereki,         Gig        Charm and a music skill Medium, big
                KwaFatso, K6,                                      tips
                uptown bars                                        

  Kombi or taxi LyniaGo         Gig        Driving licence         Medium
  driver                                                           

  Call-centre   CBD             Shift      CV and interview        Medium
  agent                                                            

  Teacher       Schools         Shift      Degree                  Medium

  Nurse         Clinic          Shift      Nursing training        Medium

  Office        CBD             Shift      Degree, CV and          Medium to
  worker, bank                             interview               high
  teller                                                           

  Luxury        LyniaGo         Gig        Licence plus high Charm High
  chauffeur                                                        

  Pilot, cabin  LyniaGo Air     Shift      Late-game training      Very high
  crew                                                             

  Phone dealer  Ximex Mall, CBD Trade      Buy phones and          Profit or
                                           accessories, resell;    loss
                                           Hustle skill sets the   
                                           margin                  

  Hair and wig  WhatsApp        Trade      Buy stock, sell to      Profit or
  seller        status, salons,            players, deliver        loss
                home                       through LyniaGo         

  Civil servant Government      Shift      Degree, CV and who you  Low but
                offices, CBD               know                    steady;
                                                                   payday
                                                                   sometimes
                                                                   late
  ----------------------------------------------------------------------------

**Getting a job:**

-   **Drop CVs** in the CBD; replies come days later (Graduates get many
    rejections)

-   **Interview:** a short question round scored on Book Smarts and
    Charm

-   **Who you know:** a friend or relative already working there boosts
    your chances, the Zimbabwean way

-   **Qualifications:** driving school for a licence, a UZ degree,
    nursing training; each costs Zimcoins and days

**Keeping a job:**

-   Arrive on time: three late arrivals (babalaz mornings count) and
    you\'re fired

-   Good shifts build toward promotion; random retrenchment events can
    still hit

-   You can hold a shift job and do gigs or hustles on the side, limited
    only by the 24-minute day

**Getting paid:** gig and hustle money lands instantly in the LyniaGo
Wallet or as cash; shift workers are paid on payday every 5 days, the
same cycle as rent, so a late payday is real tension.

**Skills (rise with use):** Driving, Hustle (trading and bargaining),
Book Smarts (office jobs), Charm (social, tips). UZ Students gain skills
faster.

**Careers:** each job has 5 levels; promotions come from shifts worked
plus the related skill. Higher levels unlock better pay and the next job
(rider to taxi driver to luxury chauffeur to LyniaGo Air pilot).

**Housing ladder:** Mbare lodger room, then a township flat, then an
Avondale cottage, then your own peri-urban stand (Epworth, Domboshava,
Ziko or Harare South) built in stages (foundation, walls, roof,
durawall, solar), then Borrowdale.

**Furniture:** every home starts nearly empty; players buy furniture
with Zimcoins at a furniture shop in town, delivered by LyniaGo, and
each piece does something.

  -----------------------------------------------------------------------
  Item                        What it does
  --------------------------- -------------------------------------------
  Bed                         Better sleep restores more Energy (a
                              mattress on the floor is the starting
                              point)

  Gas stove                   Cook during load-shedding

  Fridge                      Keeps food, so fewer trips to the tuckshop

  Solar kit                   Power during load-shedding for lights,
                              phone and TV

  TV and decoder              Watch derby day and EPL at home; host
                              friends for Social

  Sofa set                    Host visitors; raises Social when friends
                              come over

  Display cabinet (wall unit) The classic lounge centrepiece; raises
                              Respect with visitors

  Water tank                  Keeps water through water cuts
  -----------------------------------------------------------------------

-   **Lay-by:** pay in instalments over several rent cycles and collect
    when fully paid, the way many Zimbabweans buy furniture

-   **Moving:** furniture moves with you; if you\'re evicted to a
    smaller place, what doesn\'t fit goes into storage until you have
    room

-   **Real-money versions:** premium designs of the same items (leather
    sofa, gold-trim wall unit) work like the Zimcoin versions and also
    raise Respect (social standing) whenever visitors see them, up to a
    weekly cap

**Selling when broke:** players can sell furniture and assets for
Zimcoins to pay rent or start again.

  -----------------------------------------------------------------------
  What you sell    Where                  You get
  ---------------- ---------------------- -------------------------------
  Furniture        Mbare second-hand      About half the shop price at
                   market, or another     Mbare; any agreed price from a
                   player                 player

  Taxis            Another player, or     Agreed price, or a fixed
                   back to LyniaGo        trade-in value

  Cattle           Kumusha buyers         Market price for the season
                                          (lower in drought)

  Businesses       Another player         Agreed price

  Houses and       Another player, or an  Agreed price, or a quick-sale
  stands           estate agent in town   discount from the agent
  -----------------------------------------------------------------------

-   **Player-to-player sales** go through the game: Zimcoins are held
    until the item changes hands, so nobody gets scammed

-   **Premium (real-money) items** can\'t be sold for Zimcoins;
    otherwise real money could buy Zimcoins indirectly

-   **Harare Gossip:** \"Spotted at Mbare: a former Borrowdale Mbinga
    selling his wall unit\"

**Life goals (one per starting life, shown on Day 2):**

  -----------------------------------------------------------------------
  Starting life        Life goal
  -------------------- --------------------------------------------------
  Mbinga               Stay the most respected person in the city for 30
                       days

  Uptown Kid           Earn your own money without family help

  Diasporan            Build Mai a house

  UZ Student           Graduate and land a CBD job

  Graduate, No Job     Get hired, then promoted

  Mbare Vendor         Own a shop

  Hwindi               Run your own LyniaGo taxi service

  Ghetto Yut           Build your own house on a stand
  -----------------------------------------------------------------------

Finishing a life goal gives a shareable achievement card.

## Investing and owning

Investing turns players from workers into owners: money that earns while
you do something else, the way wealth is actually built in Zimbabwe.

  -----------------------------------------------------------------------
  Investment         How it works                        Risk
  ------------------ ----------------------------------- ----------------
  Rental rooms       Build on your stand, then rent      Tenants pay late
                     rooms to other players and set      or leave
                     house rules                         

  Businesses         Tuckshop, sadza kitchen, bhawa,     Slow days,
                     salon or barber, car wash           raids,
                                                         load-shedding

  LyniaGo taxi       Buy taxis, take a cut of every trip Fuel price
  service                                                swings

  Cattle kumusha     Herd grows over time; raises        Drought, disease
                     Homecoming Score; needed for roora  

  Farming kumusha    Plant maize in the rainy season     Drought can wipe
                     (Nov--Mar), harvest later           out the crop

  Mukando            Group savings with weekly payouts   A member stops
                                                         paying
  -----------------------------------------------------------------------

**All investments pay out daily** at 6pm (game time), after running
costs; some days are bad days and pay little or nothing.

**E-Kreator (the Ponzi trap):** a parody of the schemes that burned
Zimbabweans, run by the game, never by players.

1.  **The pitch:** flashy adverts and a smooth-talking character promise
    30% returns a week (\"Invest 100 Zimcoins, get 130 next Friday!\").

2.  **It pays, at first:** early joiners really are paid, from newer
    players\' deposits, and their wins show up in Harare Gossip.

3.  **Recruitment bonus:** bring friends and earn a cut, so the scheme
    spreads through chat and mukando groups.

4.  **The collapse:** when new deposits slow, or at a random point, the
    app goes offline and the founder \"relocates to Dubai\"; everyone
    still in loses their money.

5.  **The aftermath:** Harare Gossip runs the story (\"E-Kreator boss
    vanishes with millions of Zimcoins\"), Mai says \"I told you\", and
    early joiners who cashed out keep their profits.

**Rules:** one scheme per season, run by the server; players can\'t
create their own; a cap on how much anyone can put in; and a fictional
name rather than the real E-Creator, to avoid legal trouble and
upsetting people who lost real money.

**Hiring players:** owners can hire other players as drivers, shop staff
or kitchen staff, pay them wages, and keep the profit.

**Kept out:** player-to-player loans (chimbadzo-style) and anything
resembling real shares or crypto.

### Real estate market

Property is the main way to build wealth: buy land and buildings, rent
them to other players and computer tenants, and profit as values rise.

  -----------------------------------------------------------------------------
  Property     Where            Respect needed How it earns    Risks and costs
  ------------ ---------------- -------------- --------------- ----------------
  Uptown stand Borrowdale,      Big name       Value rises     Expensive; full
               Highlands,                      every week;     title deeds, so
               Greendale, Mt                   build to live   safe
               Pleasant and                    in or rent out  
               other good                                      
               neighbourhoods                                  

  Peri-urban   Domboshava,      None           Cheapest land;  Not regularised:
  stand        Ziko, Harare                    value rises     council can take
               South, Epworth                  every week;     it over, often
                                               build to unlock discovered when
                                               rent            you try to
                                                               resell; land
                                                               barons selling
                                                               the same stand
                                                               twice

  Rooms to let Any house you    Known          Daily rent from Late payers,
               own                             lodgers you     noise complaints
                                               house           

  Flat or      Ghetto and       Respected      Daily rent from Empty weeks if
  cottage      uptown areas                    one tenant      rent is set too
                                                               high

  Shop         Mbare Musika,    Respected      Daily rent from Council raids
               CBD, Ximex,                     players running hit tenants;
               township                        businesses in   tenants leave
               shopping centres                it              

  Commercial   CBD              Big name       Several shops   High price,
  building                                     and offices     council rates,
                                               paying rent     maintenance

  Uptown house Borrowdale,      Big name       Rent to rich    Expensive upkeep
               Highlands                       players, or     
                                               live in it      
  -----------------------------------------------------------------------------

**Who you buy a stand from:**

  ------------------------------------------------------------------------
  Seller               Price      Paperwork          Takeover risk
  -------------------- ---------- ------------------ ---------------------
  Estate agent or      Highest    Title deeds or     Low
  developer (in town)             council approval   

  Sabhuku (village     Cheapest   A letter from the  Highest: council may
  head) in peri-urban             sabhuku, nothing   declare the land
  areas                           from council       irregular and take it

  Land baron (a        Very cheap Fake or shared     Very high: the stand
  stranger with a                 papers             may already belong to
  \"deal\")                                          someone else
  ------------------------------------------------------------------------

When council takes over a stand, the owner loses the land and anything
built on it, and Harare Gossip runs the story (\"Ziko homeowner told:
this land was never yours\"). Players can lower the risk by paying for a
council check before buying.

**How the market works:**

-   **Landlords set the rent;** too high and the property sits empty,
    fair and tenants stay

-   **Tenants** can be other players (a vendor renting your Mbare shop)
    or computer tenants when no player is renting

-   **Player businesses need premises:** a tuckshop, salon or kitchen
    must rent or own a shop, so landlords and business owners depend on
    each other

-   **Weekly costs:** council rates and maintenance; skip maintenance
    and rent falls

-   **Buying and selling:** properties are listed in Harare Gossip
    classifieds; land and buildings sell at market value, which usually
    rises

### Inflation

Inflation is a core rule of the economy: cash left sitting loses value
every week, so the only way to protect your money is to invest it in
assets that grow faster than prices rise.

  -----------------------------------------------------------------------
  Where your money   Weekly change against         Result
  sits               inflation (to test)           
  ------------------ ----------------------------- ----------------------
  Cash in hand or    Loses the full inflation rate Shrinks every week
  LyniaGo Wallet                                   

  Mukando            Pays back what you put in, no Protects against
                     growth                        spending, not against
                                                   inflation

  Cars, boats,       Lose value on top of          Status, not investment
  furniture, phones  inflation                     

  Businesses         Daily payouts rise with       Beats inflation if
                     prices                        well run

  Rental property    Rents rise with inflation,    Beats inflation
  (rooms, flats,     plus the building\'s value    
  shops, buildings)  grows                         

  Land (stands)      Value grows faster than       Best long-term
                     inflation every week          protection, with
                                                   takeover risk on
                                                   peri-urban land
  -----------------------------------------------------------------------

**How it works:**

-   Prices of food, transport, rent and goods rise each week (to test:
    1--3%), with occasional price-shock weeks

-   Asset returns are always set above the inflation rate: land and
    rental property grow by inflation plus an extra margin; business
    payouts rise with prices

-   Hustle and starter-job pay rises with inflation every week, so new
    players can always survive; better jobs adjust at promotions and
    each season

-   The LyniaGo Wallet shows what inflation cost your cash this week
    (\"Your 500 Zimcoins lost 12 this week; land rose 3%\"), nudging
    players to invest

-   Harare Gossip publishes a weekly \"price of bread\" index

-   Prices are rebased at the start of each season so numbers never grow
    out of control

**Making sure every player knows about inflation:**

-   **Day 2 lesson:** the first price rise is part of the first-session
    story, explained by Mai

-   **Inflation meter** always on the LyniaGo Wallet screen: this
    week\'s rate and what your cash lost

-   **Price tags show the change:** shop prices carry a small up-arrow
    with last week\'s price

-   **Monday announcement:** a city-wide banner with the new week\'s
    inflation rate and the price of bread

-   **Mai\'s reminders:** regular messages nudging players to invest
    (\"Your cousin bought a stand in Domboshava. Ko iwe?\")

-   **Harare Gossip:** the weekly price index, plus stories of players
    whose savings shrank and players whose land doubled

-   **Investment screens** show the asset\'s growth next to inflation,
    so players see they\'re winning

### What loses value

Cars, boats, furniture, phones and laptops lose value from the day you
buy them: they resell for much less than you paid (about half at first,
falling further with age). Land and buildings are the exception and
usually gain value.

## Relationships

Every pair of players has a relationship meter that moves from stranger
to friend, close friend and partner, driven by time together, gifts and
shared events.

-   **Friendship:** chat, hang out, send gifts through LyniaGo, join the
    same mukando

-   **Dating:** dates at Sam Levy\'s, the bhawa or a braai; nothing
    explicit, 18+ only, with block and report on every player

-   **Roora and marriage:** your family sends negotiators; you pay in
    Zimcoins and cattle; married players share a house and goals and can
    host a wedding event

-   **Family obligations:** uncles, aunts and cousins asking for help,
    delivered through Mai

-   **Rivals:** light competition, such as two vendors fighting for
    customers at Mbare

**No relationship drama:** no cheating, small houses or divorce fights.
Couples can break up, and Harare Gossip reports new couples, weddings
and breakups.

**Partners:** every character is registered as male or female at
sign-up. Dating, roora and marriage are between a male and a female
character only; friendships, mukando, business and hosting are open to
everyone.

## Town life

The city runs on a weekly and monthly rhythm, so different days feel
different and give players reasons to meet.

**More places:** barber or salon, clinic, Rufaro Stadium, bank, petrol
station with queues, internet café, Avondale nightlife, Charge Office
(police station in town, where arrested players spend the night).

**Braai and party spots (cheapest to most exclusive), all outdoor
drinking, music and partying:**

  --------------------------------------------------------------------------
  Spot         Area          Vibe                          Who goes
  ------------ ------------- ----------------------------- -----------------
  Mereki       Warren Park D The iconic open-air braai     Everyone,
                             joint: red dust, loud music,  especially
                             planes overhead               weekends

  KwaFatso     Highfield     Township braai, outdoor       Ghetto Yuts,
                             drinking and music            Hwindis, vendors

  K6           Kuwadzana 6   Bars, loud music, outdoor     Township party
                             drinking and partying         crowd

  Avondale     Avondale      Quieter, cleaner, pricier     Graduates,
  garden braai               drinks                        Diasporans

  Borrowdale   Borrowdale    Private pool party,           Mbingas, Uptown
  pool braai                 invite-only, flashy           Kids

  Lake Chivero Outside       Weekend trip by LyniaGo;      Couples, mukando
               Harare        braai and drinks by the water groups
  --------------------------------------------------------------------------

Higher-end spots cost more to enter and give more Respect; Mereki gives
the most Social. Drinking raises Social and spends money, and a big
night out brings a babalaz: low Energy the next morning, so you may be
late for work.

**What you do at a braai spot:**

1.  **Buy meat at the butcher:** choose and pay (beef, chicken,
    boerewors, pork); better cuts cost more and impress your group

2.  **Pay the braai master** to cook it for you, or braai it yourself if
    you\'ve raised the skill

3.  **Buy drinks** from the bottle store at the spot

4.  **Pick your spot:** sit on the benches, or park and set up around
    your car with picnic chairs (needs a car; picnic chairs are bought
    separately and raise Respect)

5.  **Music:** listen to the spot\'s DJ, or play your own from your
    car\'s sound system (a better sound system draws a crowd)

6.  **Host friends:** start a group, invite friends, split or cover the
    bill; covering for everyone raises Respect

**What you do at a bar:**

-   Order drinks at the counter, or book a table with table service
    (uptown)

-   VIP sections and bottle service at uptown bars, with the unpaid-tab
    risk

-   Dance floor with a DJ; bid Zimcoins to play your song next (see
    music bidding below)

-   Watch football on the big screens on match days

-   Pool table and games with other players

-   Bars are indoor, nighttime and pricier; braai spots are outdoor,
    daytime-to-evening and centred on food and cars

**Entry fees and tips:** every bar, club and braai spot charges at the
door before you can go in; the further uptown, the more it costs. All
fees rise with inflation.

  ------------------------------------------------------------------------
  Place                                 Area                Entry
                                                            (first-pass,
                                                            Zimcoins)
  ------------------------------------- ------------------- --------------
  Mereki, KwaFatso, K6                  Downtown (township) 2

  Ligi                                  Moderate            5

  Avondale garden braai                 Uptown              8

  Lake Chivero                          Outside Harare      10

  Pabloz, Evitro, Smokehouse, Jam Tree, Uptown              15
  Pariah State, Karma                                       

  Donnybrook race day (spectators)      Uptown              15

  Borrowdale pool braai                 Uptown, invite-only 20
  ------------------------------------------------------------------------

**Uptown tip:** every purchase at an uptown bar or club adds a mandatory
20% tip (a 50-Zimcoin bottle costs 60). Downtown spots have no mandatory
tip. The tip counts toward the bar tab, so it can push an Mbinga over
the edge into an unpaid tab and a night at Charge Office.

**Music bidding:** at bars, braai spots and parties, players bid
Zimcoins to choose the next song; the highest bid plays next and the
winner\'s name shows on screen (\"Now playing, requested by Ghetto Yut
Tafadzwa\"). Only songs by the featured artists can be chosen: Winky D,
Jah Prayzah, Alick Macheso, Hulengende and Jnr Spraggar.

**Weekend live shows:** big concerts every weekend by the same artists.

-   **Tickets:** general, VIP and backstage; VIP and backstage need more
    Social ladder and raise it more

-   **At the show:** dance, buy drinks, take photos for share cards,
    meet other fans

-   **Harare Gossip:** who was in VIP, who arrived in what car, the
    biggest spender of the night

-   **Advertisers:** a natural fit for sponsored shows

**Golf:** a golf club in Borrowdale for the rich.

-   Membership needs Big name standing; non-members pay per round as a
    member\'s guest

-   Play rounds against other players in a short skill game

-   Networking: rounds with Big name players can unlock better jobs and
    business deals

-   Raises Social ladder; golf gear and outfits are premium looks

**Bars and nightlife:**

  --------------------------------------------------------------------------
  Bar          Tier       Who goes                In the game
  ------------ ---------- ----------------------- --------------------------
  Pabloz       Uptown     Mbingas, Uptown Kids,   Expensive drinks, big
                          Diasporans              Respect, dress code

  Evitro       Uptown     Mbingas, Uptown Kids,   Expensive drinks, big
                          Diasporans              Respect, dress code

  Smokehouse   Uptown     Mbingas, Uptown Kids,   Expensive drinks, big
                          Diasporans              Respect, dress code

  Jam Tree     Uptown     Mbingas, Uptown Kids,   Expensive drinks, big
                          Diasporans              Respect, dress code

  Pariah State Uptown     Mbingas, Uptown Kids,   Expensive drinks, big
                          Diasporans              Respect, dress code

  Karma        Uptown     Mbingas, Uptown Kids,   Expensive drinks, big
                          Diasporans              Respect, dress code

  Ligi         Moderate   Graduates, UZ Students, Fair prices, good Social
                          working crowd           
  --------------------------------------------------------------------------

Uptown bars are where Mbingas show off and where Harare Gossip\'s
\"Spotted\" stories happen. Real venues can also become paying partners
(named specials, sponsored nights), the way Quilox appears in Lagos
Life.

**Lake Chivero getaways:** a weekend escape outside Harare, reached by
LyniaGo, where the rich show off on the water.

  ------------------------------------------------------------------------
  Activity         How it works           Rewards
  ---------------- ---------------------- --------------------------------
  Braai by the     Entry fee, bring meat  Social; good for couples and
  water            and drinks             mukando groups

  Boat cruise      Pay per trip, go with  Social and Respect; a date here
                   friends or a date      boosts relationships

  Chalets          Rent for a night or a  Rest restores full Energy;
                   weekend                Respect for being seen there

  Speed boat       Rent by the hour, or   Respect; owners can give rides
                   buy your own           or rent it out to other players

  Luxury boat      Buy one (Big name      Top Respect; host boat parties;
                   Respect needed)        run paid cruises for other
                                          players as a business

  Private island   Only a handful exist   The highest status in the game;
                   in the whole game;     build a lodge, host invite-only
                   Mbinga-level Respect   island parties, charge other
                   needed; reachable only players to visit
                   by boat                
  ------------------------------------------------------------------------

Boats and islands are assets: they count toward the Rich List, can be
sold when you\'re broke, and come in premium real-money designs. Harare
Gossip: \"Spotted on Chivero: a certain Uptown Kid and his new speed
boat.\"

**Donnybrook race days:** the race course where owners flex the
supercars they\'ve bought and race them.

-   **Cars:** everyday car, then sports car, then supercar (Big name
    Respect needed); all are assets, sellable when broke, with premium
    real-money paint and rims

-   **Racing:** pay an entry fee and race other players in a short
    driving challenge; the result depends on driving skill and the car,
    not luck

-   **Winning:** a trophy for your house, big Respect, a Harare Gossip
    headline and a share of the entry fees

-   **Spectators:** pay to get in, show off in the car park, watch the
    races, and meet people

    -   **Trackside bar:** drinks, champagne, VIP tables and food;
        buying champagne for your table raises Respect, and spraying it
        after a win is the ultimate flex (the same unpaid-tab risk as
        uptown bars)

-   **Race day:** once a week, a city-wide event like the derby at
    Rufaro

Harare Gossip: \"Donnybrook: Borrowdale Mbinga\'s brand-new supercar
lost to a Highfield taxi owner.\"

**Cars you can own (cheapest to most exclusive):**

  -------------------------------------------------------------------------
  Tier             Cars           Respect needed Best for
  ---------------- -------------- -------------- --------------------------
  Everyday         Honda Fit GP5, None           Cheap fuel; the classic
                   Toyota Aqua                   LyniaGo taxi

  Step up          Honda Vezel    Known          Students and young workers
                                                 showing they\'ve made
                                                 progress

  Bakkies and SUVs Toyota Hilux   Respected      Kumusha trips on rural
                   GD6, Hilux                    roads (bonus at the
                   Travo, Toyota                 December Homecoming),
                   Fortuner, Ford                braai spots, LyniaGo
                   Raptor                        luxury rides

  Luxury           Range Rover    Big name       Uptown bars, Borrowdale,
                                                 VIP arrivals

  Top              Supercars,     Mbinga level   Donnybrook racing, the
                   Rolls Royce                   ultimate flex
  -------------------------------------------------------------------------

**Running a car costs money, and the more valuable the car, the more it
costs:**

  -------------------------------------------------------------------------------
  Cost        How it works          Fit / Aqua Hilux /    Range Rover Supercar /
                                               Fortuner               Rolls Royce
  ----------- --------------------- ---------- ---------- ----------- -----------
  Fuel        Paid per trip at the  Low        Medium     High        Very high
              petrol station;                                         
              bigger engines burn                                     
              more                                                    

  Service     Every few weeks at a  Low        Medium     High        Very high
              garage; skip it and                                     (imported
              the car can break                                       parts)
              down                                                    

  Licence and Paid each season to   Low        Medium     High        Very high
  insurance   keep driving                                            

  Repairs     After breakdowns or   Low        Medium     High        Very high
              potholes                                                
  -------------------------------------------------------------------------------

-   All running costs rise with inflation

-   A skipped service raises the chance of a breakdown: stranded on the
    road, a tow bill, a missed shift, and a Harare Gossip story if it\'s
    a supercar

-   Cars also lose value over time (see What loses value), so a supercar
    is the ultimate flex but a heavy drain on cash

-   Every car raises Respect when seen, counts toward the Rich List, can
    be sold when broke, and takes premium paint, rims and sound systems

  -----------------------------------------------------------------------
  When               What happens
  ------------------ ----------------------------------------------------
  Every morning      Rush hour at Copacabana; long ZUPCO queues

  Friday night       Avondale nightlife and bhawas fill up

  Saturday           Braais and weddings

  Sunday             Church, city-wide gathering

  Month-end          Payday rush: shops fill up, prices rise

  Event days         League matches at Rufaro (Dynamos, CAPS United,
                     Scotland FC, Hardroc FC, FC Platinum, Ngezi
                     Platinum), concerts, market days
  -----------------------------------------------------------------------

**Load-shedding by area:** a published ZESA-style schedule, so Avondale
and Mbare lose power at different times and players plan around it.

**UZ SRC elections (campus event, once a season):** only UZ Student
players with Big name standing can run for SRC; everyone else on campus
votes.

-   **Campaigning:** put up posters, give speeches at the UZ campus,
    host braais, make promises (\"Free Wi-Fi in every hostel\", \"Better
    sadza at the dining hall\", \"Kombis to campus at student price\")

-   **Voting:** UZ Student players vote; non-students can endorse
    candidates and sponsor campaigns

-   **Winning:** SRC President gets a title, a campus office, Respect
    and a Harare Gossip headline; winning promises become real campus
    perks for the season

-   **Drama:** rival campaigns, endorsements from Mbingas, and scandal
    stories in Harare Gossip

**Rules:** campus issues only; no real political parties, slogans,
colours or politicians, and chat filters block party names during
campaigns.

**Harare Mayor elections (once a season):** players run for Mayor of the
in-game Harare, and every player votes.

-   **Who can run:** players with Big name standing who pay a nomination
    fee

-   **Campaigning:** billboards (paid, like any advertiser), speeches at
    Copacabana and Mbare, rallies with braais and music, endorsements
    from other players

-   **Promises are city projects:** fix potholes (faster travel), more
    water (fewer water cuts), clean the markets, fewer council raids, a
    new kombi rank

-   **The Mayor\'s term:** chooses one city project each week from a
    fixed list and budget; the result is felt by every player; gets a
    Town House office, a title on their name and a weekly Harare Gossip
    column

-   **Accountability:** Harare Gossip tracks promises kept and broken;
    the next election shows the record

-   **Rules:** city issues only; no real political parties, slogans,
    colours or real politicians; the Mayor can\'t change prices, rent
    rules or anyone\'s money; chat filters stay on during campaigns

**Harare Gossip:** the city\'s loudest gossip page, an app on the
in-game phone that turns real players\' in-game lives into headlines,
built for screenshots and sharing.

-   **\"Breaking\" headlines:** \"Mbare vendor marries Borrowdale
    Mbinga! Sources say the roora was paid in cattle and promises.\"

-   **Spotted:** \"Spotted at Sam Levy\'s: a certain Hwindi buying
    drinks for the whole table. Where is this money coming from?\"

-   **Blind items:** \"Which Diasporan has been back three weeks and
    still hasn\'t visited Mai? We are watching.\"

-   **Who\'s dating who:** weekly list of new couples and weddings, plus
    breakups (\"It\'s over at the Avondale cottage\")

-   **Evictions and comebacks:** \"From Borrowdale to Mbare in one week:
    Mbinga\'s money has dried up\", plus landlord evictions (\"Evicted
    from Budiriro: the music was too loud and the yard was never
    swept\")

-   **December specials:** who arrived kumusha by LyniaGo Air and who
    came by ZUPCO

-   **Reactions:** players react with laughing, shocked or \"we knew\"
    emojis and share headlines as cards

**Wanted list and tip-offs:**

-   **Wanted:** players who pass a threshold of unpaid fines and
    penalties (camera fines, spot fines, raids dodged) appear on a
    \"Most Wanted in Harare\" board with their character name and photo;
    they face more checks until they pay, and paying clears their name

-   **Raid tip-offs:** rumours of incoming council raids (\"Council
    trucks spotted near Mbare Musika, tomorrow morning\"); vendors,
    hustlers and hwindis who read them in time can move their goods

-   **False alarms:** some tip-offs are wrong, so players learn to trust
    their own street sense

**Harare Rich List (weekly):**

-   **Top 50 richest players** by net worth: Zimcoins plus houses,
    stands, businesses, taxis and cattle

-   **Category lists:** richest Ghetto Yut, richest UZ Student, richest
    Hwindi, so every starting life has someone to chase

-   **Movers:** biggest climber of the week, and biggest fall (\"From
    number 3 to number 41: what happened, Mbinga?\")

-   **Badge:** the top 10 wear a Rich List badge on their character for
    the week (looks only, no advantage)

-   **Fair play:** fortunes that grow suspiciously fast are checked
    before they appear, and players who opted out of Harare Gossip are
    left off

**Classifieds:** a section of Harare Gossip where real businesses post
what they\'re selling, read by every player who opens the app.

-   **Categories:** phones and laptops, cars, stands and property,
    furniture, food, services (salons, tutors, repairs), jobs, events

-   **Each listing:** photo, short description, price, area, and a
    button to WhatsApp or the website (same click and link-safety rules
    as billboards)

-   **Pricing (test):** \$1--\$3 per listing per week; **Featured**
    listings pinned to the top for \$5 a week

-   **Booking:** the same self-serve page as billboards, paid with
    Paynow, live after a quick approval

-   **Player listings:** players can also list in-game items (furniture,
    taxis, houses) for Zimcoins in a separate free section, using the
    game\'s protected player-to-player sales

**Rules:** stories come only from in-game events and use character
names; nothing players type is published as gossip; players can opt out
of being featured; no real-world people named.

## UZ campus life

At UZ everything costs Zimcoins, from lectures to the gym, and what you
own and where you\'re seen decide your standing on campus, so students
have to hustle to keep up.

**Studying (paid):**

-   **Lectures:** pay per semester; attend to move your degree forward,
    skip too many and you risk failing

-   **Library:** pay for access; studying raises Book Smarts

-   **Fees clearance:** no fees paid, no exams

-   **Exams** at the end of each semester; fail and you sit sups
    (supplementary exams)

-   **Industrial attachment:** a required placement at a CBD company
    that can become a job offer

-   **Graduation:** cap and gown, family arrives, Mai: \"Mwana wedu
    akabudirira!\"

**Campus status (all bought with Zimcoins, all raise Respect):**

  -----------------------------------------------------------------------
  What      Cheap option           Status option
  --------- ---------------------- --------------------------------------
  Phone     Basic phone            Latest flagship phone

  Laptop    Second-hand laptop     New slim laptop (also speeds up
                                   studying)

  Car       No car, kombi to       Your own car on campus
            campus                 

  Food      Dining hall sadza      The cool campus canteens

  Fitness   Jogging around campus  Varsity gym membership

  Going out Hostel bash            Uptown bars with friends

  Room      Bare hostel room       Furnished room, or an off-campus place
                                   in Mt Pleasant or Avondale
  -----------------------------------------------------------------------

**Hostel life:** Manfred, New Complex and Swinton; roommates, room
inspections and noise rules. Rich students skip the hostels: they rent
off campus in Mt Pleasant or Avondale and drive to class, which costs
rent and fuel but brings top Respect.

**Making money as a student:**

-   **Campus hustles:** selling snacks, airtime and data in hostels;
    tutoring first-years; library assistant or campus shop job

-   **CBD job hunt:** go into town, visit companies and land part-time
    or remote work (data entry, social media, customer support) done
    from your room

-   **Drive for LyniaGo:** taxi driving between lectures once you have a
    licence; LyniaGo deliveries to the hostels

-   **Doing other students\' assignments:** good money from lazy or busy
    students, but if the university catches you, both of you face a
    disciplinary hearing and possible suspension, and Harare Gossip
    hears about it

**Social life:** Freshers\' week at the start of each season, clubs
(debate, drama, Christian Union, the UZ football team), campus bashes,
dating, and SRC elections.

**Hosting parties:** students can throw parties in their hostel room or
their off-campus house, paid for with Zimcoins.

  -------------------------------------------------------------------------
  Party        Costs         Rewards              Risks
  ------------ ------------- -------------------- -------------------------
  Hostel room  Drinks,       Social with          Room inspection catches
  party        snacks, a     roommates and        you: a fine from the
               speaker       friends              hostel

  Off-campus   Drinks, braai Big Social and       Landlord: \"Musaite noise
  house party  meat, a DJ,   Respect; more        umo!\", and repeat
               lights        guests, bigger       parties risk eviction
                             rewards              
  -------------------------------------------------------------------------

The biggest party of the week makes Harare Gossip (\"Mt Pleasant house
party: half of UZ was there, the neighbours were not happy\").

Phone type and owning a car count for status across the whole game, not
only at UZ.

## Church

Going to Christ is King Church on Sunday earns Zimcoins, and paying a
10% tithe brings a blessing during the next rent cycle.

-   **Attend Sunday service:** earn Zimcoins plus Social, once per
    Sunday

-   **Pay tithe:** 10% of what you earned since last Sunday

-   **The blessing (one, at random, before the next rent day):**

    -   You find a deal: a big discount on your next purchase

    -   Your investment grows at double speed for the cycle

    -   A work bonus worth double your tithe

-   **Limits:** one blessing per rent cycle, with a cap on its size, so
    tithing can\'t be used to multiply money endlessly

-   Mai\'s \"Namata mwanangu\" reminds players before Sunday

**Sermons quote scripture only, with no explanation (King James
Version):**

  -----------------------------------------------------------------------
  Theme                   Verse
  ----------------------- -----------------------------------------------
  Ten Commandments        \"Thou shalt have no other gods before me.\"
                          (Exodus 20:3)

  Ten Commandments        \"Remember the sabbath day, to keep it holy.\"
                          (Exodus 20:8)

  Ten Commandments        \"Honour thy father and thy mother.\" (Exodus
                          20:12)

  Ten Commandments        \"Thou shalt not steal.\" (Exodus 20:15)

  Ten Commandments        \"Thou shalt not bear false witness against thy
                          neighbour.\" (Exodus 20:16)

  Jesus                   \"Thou shalt love thy neighbour as thyself.\"
                          (Matthew 22:39)

  Jesus                   \"But seek ye first the kingdom of God, and his
                          righteousness; and all these things shall be
                          added unto you.\" (Matthew 6:33)

  Jesus                   \"Come unto me, all ye that labour and are
                          heavy laden, and I will give you rest.\"
                          (Matthew 11:28)

  Jesus                   \"For God so loved the world, that he gave his
                          only begotten Son, that whosoever believeth in
                          him should not perish, but have everlasting
                          life.\" (John 3:16)

  Paul                    \"For all have sinned, and come short of the
                          glory of God.\" (Romans 3:23)

  Paul                    \"Being justified freely by his grace through
                          the redemption that is in Christ Jesus.\"
                          (Romans 3:24)

  Paul                    \"Therefore being justified by faith, we have
                          peace with God through our Lord Jesus Christ.\"
                          (Romans 5:1)

  Paul                    \"The just shall live by faith.\" (Romans 1:17)

  Paul                    \"And we know that all things work together for
                          good to them that love God.\" (Romans 8:28)

  Tithe                   \"Bring ye all the tithes into the
                          storehouse\... and prove me now herewith, saith
                          the LORD of hosts, if I will not open you the
                          windows of heaven, and pour you out a
                          blessing.\" (Malachi 3:10)
  -----------------------------------------------------------------------

The church in the game is called Christ is King Church.

## Zimbabwean life details

Launch with the change problem, mukando, lodger life and data bundles:
cheap to build and very shareable.

**Launch**

-   **The change problem:** shops give change in sweets, airtime or a
    promise

-   **Mukando:** savings clubs where players pay in weekly and take
    turns collecting the pot

-   **Lodger life:** one rented room, landlord rules (gate closed at
    6pm, sweep the yard, no noise, no visitors after 10pm), shared
    toilet, ZESA-bill arguments

-   **Data and airtime:** cheap WhatsApp bundles vs costly full
    internet; no data means no LyniaGo bookings

-   **Stand building:** buy a stand, build in stages (foundation, walls,
    roof, durawall, solar)

-   **ZESA tokens and solar:** prepaid power, gas for cooking during
    cuts, solar or a generator as a status upgrade

**Culture and social life (next)**

-   Funerals with contributions and the trip kumusha

-   December kumusha exodus; the Diasporan expected to pay for
    everything

-   Weddings, roora, kitchen parties

-   Football: a league with Dynamos, CAPS United, Scotland FC, Hardroc
    FC, FC Platinum and Ngezi Platinum; the Dynamos vs CAPS United derby
    at Rufaro; EPL at the bhawa

-   Music: Zimdancehall and sungura in kombis and chillspots, gospel at
    church; real artists can promote releases

-   Food: sadza at a kitchen, maputi, chips and chicken, Mazoe

-   Chat that mixes Shona, Ndebele and English

-   Rainy season potholes (Nov--Mar), jacarandas in October, tuckshops
    and street vendors

**Kept out of the game**

-   Politics: no parties, slogans or politicians

-   Tribal jokes (Shona vs Ndebele); betting and forex trading

-   Police brutality and bribes; police appear only as fines and a night
    at Charge Office

## Events, social and fairness

Random events make each day different; social features make players come
back; fairness rules stop the game from feeling punishing or
exploitable.

**Random events (1--3 a day):**

  -----------------------------------------------------------------------
  Event                    Effect
  ------------------------ ----------------------------------------------
  Load-shedding            No cooking or charging until power returns;
                           gas, solar or a LyniaGo order gets around it

  Water cut                Hygiene can\'t be restored at home; queue at
                           the borehole

  Fuel price change        LyniaGo fares and driver earnings move for the
                           day

  Family request           Relative asks for money (Diasporans get more
                           of these)

  Funeral                  Contribute and attend for Social and Respect

  Council raid             Vendors, hustlers and hwindis lose stock,
                           goods or the day\'s takings unless they move
                           fast

  Spot fine                Mushikashika passengers and drivers may pay a
                           small fine

  Money dries up           Mbinga\'s income stops for a few days

  Traffic camera fine      Drivers who run a robot (traffic light) in the
                           CBD are caught on camera and fined from their
                           wallet; applies to LyniaGo kombi, taxi and
                           luxury drivers

  Unpaid bar tab           An Mbinga buying rounds at an uptown bar runs
                           out of money before paying the tab; arrested,
                           a night in the cells at Charge Office, the tab
                           plus a fine to pay, unless a friend pays to
                           get him out

  Goods stolen at Mbare    Shoppers who didn\'t pay for security may lose
                           part of what they bought on the way out
  -----------------------------------------------------------------------

**Social and multiplayer:**

-   Proximity chat in places, kombis and buses

-   Friends list; send gifts through LyniaGo delivery

-   Mukando groups of 3--10 players with weekly payouts

-   Player-hosted events (braais, kitchen parties) that raise Social and
    Respect

-   Sunday church gathering as a weekly city-wide moment

**Gifting money:** players can send Zimcoins to friends, partners and
family members in the game, with guardrails so it doesn\'t turn into
begging:

-   Only to players you\'re at least friends with on the relationship
    meter

-   A daily gift limit per player

-   No \"request money\" button; gifts are always the giver\'s idea

-   Big gifts show on Harare Gossip (\"Borrowdale Mbinga sends 5,000
    Zimcoins to his girlfriend for her birthday\")

**Failure without rage-quitting:**

-   No permanent death; collapse sends you to the clinic for a fee

-   Broke and evicted means moving down a housing tier, never starting
    over

-   A small daily \"hustle\" job is always available so nobody gets
    stuck at zero

**Economy safety (Lagos Life had a money exploit and had to reset
balances):**

-   The server decides every balance and payment, never the player\'s
    browser

-   Daily earning caps per job and alerts on unusual transfers

-   Ads and sponsorships pay for the game; no buying power with real
    money at launch

## Monetisation: player purchases

Players pay real money (USD) only for looks and moments, never for
Zimcoins or advantages; the purchases that sell are the ones other
players can see.

**Principles:**

-   **Visible flex:** everything bought shows on the map, at the bhawa,
    at church and on share cards. In a game about status (Mbinga
    culture), being seen is the product.

-   **Never pay-to-win:** no Zimcoins, no skill boosts, no rent help.
    Premium outfits and furniture do raise Respect when other players
    see them, up to a weekly cap, so players who don\'t pay can still
    reach the top by earning it. This keeps the economy fair and avoids
    the virtual-currency scrutiny Lagos Life faced.

-   **Direct prices, no second currency:** \"Gold chain, \$1\" is
    clearer and more trusted than buying gems first.

-   **Micro-prices:** most items \$0.50--\$2, because most players pay
    with EcoCash and every dollar matters.

**Catalogue:**

  --------------------------------------------------------------------------
  Category               Examples                              Price (test)
  ---------------------- ------------------------------------- -------------
  Starter pack           Sneakers, cap, phone cover            \$0.99
  (one-time)                                                   

  Outfits                Church Sunday best, Mbinga chain,     \$0.50--\$2
                         uptown night-out, Zimdancehall fit    

  Hair                   Braids, dreads, wigs, fades           \$0.50--\$1

  Car and kombi looks    Paint, rims, kombi art, LyniaGo taxi  \$1--\$3
                         wraps for taxi owners                 

  House decor            Sofa, TV, solar panel look, durawall  \$0.50--\$3
                         paint, garden                         

  Emotes and dances      Zimdancehall moves, \"Vape moyo\"     \$0.50
                         hwindi wave                           

  Arrivals               Red-carpet arrival at kumusha,        \$2--\$3
                         LyniaGo Air private-jet entrance      

  Season Pass (December  10 unlockable items over the season,  \$2.99
  Homecoming)            a name tag, a special share card      
  --------------------------------------------------------------------------

**What drives sales:**

1.  **Try before you buy:** a mirror at home and at salons shows the
    item on your character.

2.  **Gifting:** buy an item for another player, so partners, mukando
    groups and roora gifts all drive sales.

3.  **Diaspora gifting:** family in the UK or SA pay by card for gifts
    for players at home (\"Mainini sent you new sneakers\").

4.  **Limited drops tied to Zim moments:** December Homecoming,
    Independence Day in April, derby day, Valentine\'s; available for a
    few days only.

5.  **Show it everywhere:** share cards, Harare Gossip\'s \"Spotted\"
    stories and the bhawa all display what people are wearing.

6.  **Sunday best:** church is a weekly reason to dress up.

**Payments:** Paynow for EcoCash, OneMoney, InnBucks and cards (Lynia
already uses Paynow); payments go through the server and are confirmed
before the item unlocks.

**Numbers to watch:** share of players who buy anything (aim 2--5%),
average spend per paying player, best-selling categories, gift share of
sales.

## Monetisation: billboards

Sell a fixed number of ad slots across the city, price them by how many
players see them, and make booking self-serve so small businesses can
buy as easily as big brands.

**Ad slots:**

  --------------------------------------------------------------------------
  Tier            Where                     Formats         Launch price
                                                            (test)
  --------------- ------------------------- --------------- ----------------
  Prime           Copacabana, CBD robots,   Large           \$50--\$150 a
                  Charge Office, Rufaro,    billboards      week
                  Mereki                                    

  Mid             Mbare Musika, Ximex, Sam  Billboards,     \$20--\$50 a
                  Levy\'s, Avondale, UZ     shop-front      week
                  campus                    signs           

  Neighbourhood   Township shops, KwaFatso, Small boards,   \$5--\$15 a week
                  K6, peri-urban stands     wall murals     

  Moving          LyniaGo kombis, ZUPCO     Side wraps seen \$30--\$100 a
                  buses                     across the      week
                                            whole map       
  --------------------------------------------------------------------------

**Making each slot earn more:**

-   **Rotation:** each board shows up to 4 advertisers in turn, so one
    location sells four times

-   **Tap to act:** players tap a billboard to open the advertiser\'s
    WhatsApp, website or a promo code, so advertisers get customers, not
    just views

-   **Prices follow players:** start with flat weekly prices; once
    traffic is measured, price per 1,000 views and raise prices as the
    player base grows

**Clicking an ad:**

1.  A player taps a billboard or kombi wrap; a card opens with the
    business name, a short offer and a button (\"Chat on WhatsApp\" or
    \"Visit website\").

2.  **WhatsApp** opens the business chat with a ready message: \"Hi, I
    saw your ad in Zim Life.\" The business knows exactly where the
    customer came from.

3.  **Website** opens in a new tab after a one-line notice (\"You\'re
    leaving Zim Life to visit Mai Chipo\'s Kitchen\"), so players stay
    in control and the game stays open.

4.  Every click passes through Zim Life\'s own link first, so each tap
    is counted for the advertiser\'s weekly report.

**Link safety:** only website and WhatsApp links are accepted; every
link is checked at approval and re-checked weekly; players can tap
\"Report ad\" on any card; an ad linking to a scam, betting or Ponzi
offer is removed and the advertiser banned.

**What advertisers get (weekly report):** views, unique players who saw
the ad, taps, and the busiest times, so they can see what they paid for
and renew.

**Self-serve booking page:** choose location and week, upload the image,
pay with Paynow; ads go live after a quick approval. This opens the
market to thousands of small Zimbabwean businesses, starting with
merchants already on LyniaGo.

**Classifieds in Harare Gossip** are a cheaper entry point for small
businesses: \$1--\$3 a listing a week, \$5 to feature it, booked on the
same page (details under Town life).

**Ad rules:** no politics, betting, forex, scams or Ponzi-style offers;
alcohol allowed (the game is 18+); ads must fit the street look (sizes
and a simple template provided).

**Launch plan:**

1.  **Fill the city before launch:** LyniaGo takes some prime slots, and
    the first 20 small businesses get a free month, so the streets look
    real and alive on day one.

2.  **Founding advertiser offer:** 50% off the first month for
    businesses that book before launch.

3.  **Media kit:** a one-page deck with screenshots and, after week one,
    real view numbers.

4.  **Approach first:** bars and braai spots already in the game,
    musicians with new releases, phone shops at Ximex, and real-estate
    sellers of stands in Epworth, Domboshava and Ziko.

**Numbers to watch:** share of slots sold, average price per slot,
renewal rate, taps per 1,000 views.

## Multiplayer from day one

Zim Life launches as a shared, live city: every player sees and meets
other real players from the first minute, so the game is built
multiplayer-first rather than adding it later.

**Live at launch:**

-   Seeing other players walk, drive and ride around

-   Chat by place (bhawa, kombi, campus), plus private messages

-   LyniaGo orders, rides and deliveries between real players

-   Hiring, renting rooms, selling items, gifts and mukando between
    players

-   Shared events: church on Sunday, braais, house parties, Donnybrook
    race days, derby days

-   Harare Gossip, the Rich List and the Wanted board built from real
    players\' actions

**How the city is split:**

-   Each area (CBD, Mbare, UZ, Avondale, Borrowdale, Lake Chivero and so
    on) is its own live space

-   Each space holds up to about 100 players; when it fills, a second
    copy opens (\"Mbare 2\"), so a crowd never slows the game down

-   Friends and mukando groups are kept in the same copy

-   Players only receive updates about people near them, which keeps
    data use low

**Built for Zimbabwean phones and data:**

-   Runs in the phone browser, no download

-   Small, compressed updates a few times a second, so a session uses
    little data (a target to test: under 5 MB an hour)

-   Reconnects smoothly when the network drops; actions in progress are
    not lost

**The server is in charge:** all money, purchases, sales, rent and
rewards are decided on the server, never in the player\'s browser, to
stop the kind of money exploit Lagos Life suffered.

**Ready for going viral:** Lagos Life went to a million players within
days, so plan for it from the start:

-   Servers that add capacity automatically as players arrive

-   A waiting room (\"Harare is full, you\'re number 230 in the queue\")
    instead of crashing

-   A load test with thousands of fake players before launch

**Sign-up:** phone number with a WhatsApp one-time code, the same login
approach LyniaGo already uses.

**Safety from day one:** chat filters, block and report on every player,
and a small moderation team or tool watching reports.

**Suggested tech (fits the LyniaGo stack):** a real-time game server
(such as Colyseus, or Socket.IO with Redis) for the live spaces, NestJS
and PostgreSQL for accounts, money and the economy, hosted on Google
Cloud in Johannesburg (africa-south1) close to players.

## Scripts to write

The rules are designed; what\'s left is the words players read. Launch
scripts come first.

**For launch:**

1.  **Draw cards:** a tagline per starting life (\"MBINGA: Money from
    where? Nobody knows. 2%\")

2.  **First session script:** the lines for the first 10 minutes

3.  **Mai\'s message library:** about 100 messages by trigger and
    starting life, with reply choices and Mai Bond effects

4.  **Recurring characters:** landlord, Mai Chipo, tuckshop owner,
    council officer, uptown bouncer, LyniaGo dispatcher

5.  **Random event scripts:** text, choices and outcomes for every
    event, including council raids on vendors, hustlers and hwindis, and
    CBD traffic camera fines

6.  **Harare Gossip templates:** 30--50 headline patterns filled with
    players\' names and actions

7.  **Everyday game text:** need warnings, notifications, street chatter
    at ranks and markets

**For later events:** job interview questions, roora negotiation,
December Homecoming reactions, UZ SRC campaign lines, E-Kreator ads and
collapse.

**Behind the scenes:** chat filter lists (party names, slurs, scam
phrases).

**Lines already collected:**

  ------------------------------------------------------------------------
  Who        Line                   Meaning or use
  ---------- ---------------------- --------------------------------------
  Hwindi     \"2 vasara, handei!\"  Two seats left, let\'s go

  Hwindi     \"Murikuenda here      Are you going, madam? (calling
             amai?\"                passengers)

  Hwindi     \"Vape moyo!\"         Tells the driver to rev the engine and
                                    show the kombi is cool

  Landlord   \"Gate rinovharwa      Gate closes at 6pm; come back late and
             na6.\"                 you\'re locked out

  Landlord   \"Tsvairai chivanze.\" Sweep the yard; skip it and the
                                    landlord is unhappy

  Landlord   \"Musaite noise umo!\" Don\'t make noise in here; loud music
                                    or parties in your room bring a
                                    warning, and repeat offences lead to
                                    eviction
  ------------------------------------------------------------------------

## Decisions log

Every decision taken while designing Zim Life (27--28 November 2026),
including what was removed and why.

  -----------------------------------------------------------------------
  Area                 Decision
  -------------------- --------------------------------------------------
  Name and setting     Zim Life, set in Harare; a Sims-style multiplayer
                       life sim like Lagos Life, made to feel Zimbabwean

  Story                Open sandbox narrated by Mai, with seasons ending
                       in December Homecoming

  Starting lives       8 at launch by random draw: Mbinga, Uptown Kid,
                       Diasporan, UZ Student, Graduate No Job, Mbare
                       Vendor, Hwindi, Ghetto Yut

  Money                In-game money is Zimcoins; never sold for real
                       money, never cashed out

  Wallet               Branded LyniaGo Wallet

  Time                 24-minute game days; energies don\'t drain while
                       offline

  Rent                 Every 5 days played, no warning; late penalty,
                       then down a housing tier

  Energies             Hunger, Rent, Social ladder (Respect), Church
                       confirmed; Rest, Family, Data, Power and water,
                       Hygiene suggested

  Social ladder        Five Respect levels gate jobs, homes, places,
                       dating, hiring and elections

  Transport            ZUPCO buses and mushikashika exist; every other
                       mode (kombi, bike, taxi, luxury, air) is LyniaGo

  Ownership            Players can own and run LyniaGo taxi services; not
                       kombis or mushikashika

  LyniaGo              In-game food and delivery app, rider and driver
                       jobs, transport, wallet, real-world promo bridge

  Housing              Ghetto, peri-urban and uptown tiers; furniture
                       bought with Zimcoins, delivered by LyniaGo

  Investing            All investments pay daily; full real-estate
                       market; stands from agents, sabhukus or land
                       barons; council takeovers

  Inflation            Core rule; assets always beat it; shown everywhere
                       so players know

  Depreciation         Cars, boats, furniture, phones and laptops lose
                       value; land and buildings gain

  Cars                 Real names kept: Fit GP5, Aqua, Vezel, Hilux GD6,
                       Hilux Travo, Fortuner, Raptor, Range Rover,
                       supercars, Rolls Royce; running costs scale with
                       value

  Nightlife            Entry fees everywhere, higher uptown; 20%
                       mandatory tip at uptown bars

  Real places kept     Mereki, KwaFatso, K6, Pabloz, Evitro, Smokehouse,
                       Jam Tree, Pariah State, Karma, Ligi, Ximex, Lake
                       Chivero, Donnybrook, Charge Office

  Church               Christ is King Church; attending earns Zimcoins;
                       10% tithe brings one capped blessing per rent
                       cycle; sermons quote scripture only

  Relationships        Male or female chosen at sign-up; dating, roora
                       and marriage between male and female characters
                       only; breakups allowed; no cheating, small houses
                       or divorce fights

  Elections            UZ SRC and Harare Mayor, both need Big name
                       standing; city and campus issues only

  Music                Live shows and song bidding with Winky D, Jah
                       Prayzah, Alick Macheso, Hulengende, Jnr Spraggar
                       only

  Money gifts          Allowed to friends, with a daily limit and no
                       request button

  Monetisation         Focus on player purchases (cosmetics, Season Pass,
                       gifting) and billboards plus classifieds; ads
                       clickable to WhatsApp or websites

  Premium items        Raise Respect when seen, up to a weekly cap;
                       can\'t be sold for Zimcoins

  Multiplayer          Live shared city from launch day

  Removed              Betting on football; forex trading; relationship
                       drama; real politics, parties and politicians;
                       tribal jokes; police brutality

  Renamed              Harare Post became Harare Gossip; the E-Creator
                       parody became E-Kreator
  -----------------------------------------------------------------------

## Parked for later

Ideas agreed as good but kept out of the launch version, so new content
keeps arriving after launch.

  -----------------------------------------------------------------------
  Idea                                  Why later
  ------------------------------------- ---------------------------------
  Makorokoza and Money Changer starting New lives give players a reason
  lives                                 to return; Money Changer needs a
                                        sponsor-sensitivity check

  Bulawayo as the second city           Block a rival entering Zimbabwe;
                                        needs Ndebele content

  Ndebele version of Mai\'s messages    After the Shona and English
                                        launch

  Home and Away: diaspora cities        Needs more than one city; fits
  (London, Johannesburg)                LyniaGo Air and diaspora gifting

  LyniaGo Air destinations (Bulawayo,   Shown as \"coming soon\" until
  Victoria Falls, diaspora)             those cities exist

  Cross-border trader job               Fits the diaspora update

  Leaderboard-style competition beyond  Once the economy is stable
  the Rich List                         

  Sponsored events (drinks brands at    After billboards and classifieds
  Mereki, telecom data features)        prove demand

  Real employers posting real jobs      Once the audience is large

  Aggregate audience insights for       Once the audience is large
  brands (no personal data)             

  Merchandise (Mbinga and Hwindi        After the brand is known
  T-shirts, Mai\'s sayings)             

  Later seasons: Independence Day       Reuse the season structure
  (April), back-to-school (January)     

  Partnership with Chengetedzo (a Zim   Possible education tie-in, not a
  financial-literacy game for children) rival
  -----------------------------------------------------------------------

## Open questions

-   [ ] Exact spelling of the artists \"Hulengende\" and \"Jnr
    Spraggar\"

-   [ ] Music rights: permission from the five artists, their labels or
    ZIMURA for names and songs; or approach them as paying partners

-   [ ] Final energies list: which of Rest, Family, Data, Power and
    water, Hygiene to keep

-   [ ] Inflation rate (testing 1--3% a week) and whether prices rebase
    every season

-   [ ] Venues for the weekend live shows and the golf club

-   [ ] Tenants: players only, or computer tenants as well (assumed
    both)

-   [ ] Native Shona speaker to check Mai\'s phrases and the landlord\'s
    lines (\"Gate rinovharwa na6\", \"Tsvairai chivanze\")

-   [ ] What makes each uptown bar different (Pabloz, Evitro,
    Smokehouse, Jam Tree, Pariah State, Karma)

-   [ ] Validate billboard, classifieds and cosmetic prices with a few
    Harare businesses and players

-   [ ] Final price and payback time for each business; job pay ladders;
    activity count (target 150+)

-   [ ] When to register domains and \@zimlife handles (deferred; Lagos
    Life faced fake apps and sites within days)

-   [ ] Launch date: a national moment (Lagos Life launched on
    Independence Day) or ahead of December Homecoming

## Competitive position

Zim Life\'s design beats Lagos Life in 16 of 28 areas, but Lagos Life is
live, funded and expanding; the full comparison is in the [competitive
and gap analysis](https://claude.ai/artifact/CmJCs5W5UqCBnGHZQGyr5M).

-   **Lagos Life (Vatar):** launched 1 October 2026; reports 11 million
    players in its first month (self-reported); Abuja and Port Harcourt
    added, then Ghana (Accra, Kumasi, Tema) on 16 November; \$500,000
    raised, a \$2.5 million round reported in talks

-   **Zim Life ahead:** story and seasons, starting lives, Zim energies,
    Respect gating, real estate, inflation, running costs, luxury
    ladder, black tax, church, Harare Gossip, fair money, guarded gifts,
    LyniaGo, measured ads, fair purchases

-   **Lagos Life ahead:** being live, content volume (23 careers, 33
    places, 274 activities), proven tech, brand protection, hype tools,
    funding, expansion

-   **Lessons applied:** server-run economy (Lagos Life\'s money
    exploit), test in WhatsApp, TikTok and Facebook in-app browsers
    (Lagos Life failed in some), plan for viral load (day-two outage),
    protect the brand (fake apps, sites, tokens), give reasons to return
    (novelty fades)

-   **The main risk:** Vatar or a copycat reaching Zimbabwe first, so
    speed to a playable Harare matters most

## Glossary

Zimbabwean terms used across the game, for designers, developers and
advertisers who need them.

  -----------------------------------------------------------------------
  Term              Meaning in Zim Life
  ----------------- -----------------------------------------------------
  Babalaz           Hangover; low Rest the morning after a big night

  Bhawa             Township bar

  Black tax         Money expected by family from anyone earning

  Braai             Barbecue; braai spots are outdoor drinking, music and
                    food places

  Chikwereti        Debt, buying on credit

  Durawall          Concrete wall around a house; a building stage and
                    status upgrade

  Ghetto Yut        A young person from the townships

  Hwindi            Kombi conductor who calls passengers and collects
                    fares

  Kiya-kiya         Hustling to get by

  Kombi             Minibus taxi on fixed routes

  Kumusha           Rural family home; where everyone goes in December

  Lodger            Tenant renting one room in someone\'s house

  Mai               Mother; the game\'s narrator

  Mbinga            Rich, flamboyant person with new money

  Mukando           Savings club where members take turns collecting the
                    pot

  Mushikashika      Unlicensed, cheap, risky taxi

  Muzukuru          Grandchild

  Peri-urban        Areas on the city edge (Domboshava, Ziko, Harare
                    South, Epworth) with cheap, often unregularised land

  Robots            Traffic lights

  Roora             Bride price paid by the groom\'s family

  Sabhuku           Village head who allocates land in rural and
                    peri-urban areas

  Sekuru            Grandfather or uncle

  Sups              Supplementary exams after failing

  Uptown            Wealthy low-density suburbs

  ZESA              The power utility; shorthand for electricity and
                    load-shedding

  Zimcoins          The game\'s money; can\'t be bought or cashed out
  -----------------------------------------------------------------------

## Next steps

1.  **Visual style:** two or three looks for Zim Life to choose from

2.  **Draw screen:** the starting-life draw and shareable card

3.  **Main screens:** Harare map, home, the in-game phone (Mai, LyniaGo
    app and wallet, Harare Gossip), energies bar

4.  **Playable Harare test:** a small version with a few friends online
    together

5.  **Economy and load testing:** exploit tests, thousands of fake
    players, in-app browser tests

6.  **Pre-launch sales:** founding advertisers and classifieds, LyniaGo
    prime slots

7.  **Launch:** on a national moment, with share cards and a live player
    counter
