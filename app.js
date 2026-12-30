{
const T={et:{kirjas:'Kirjas',katkestaM:'Katkesta',eiTool:'Ei olnud tööl',muudaP:'Muuda',tundi:h=>`${h} ${h==='1'?'tund':'tundi'}`,mituN:'Märgi mitu päeva korraga',mituP:'Vajutage päevadele, mida tahate kirja panna.',mituIga:'Igale päevale',mituToo:n=>`Olin tööl, salvesta ${n} ${n===1?'päev':'päeva'}`,mituHaige:n=>`Olin haige, salvesta ${n} ${n===1?'päev':'päeva'}`,mituOk:n=>n===1?'Salvestatud 1 päev.':`Salvestatud ${n} päeva.`,salvestaE:'Salvesta eilne päev',loppL:'Kui mõni päev on kirja panemata, lisage see siin. Saate seda teha kuni',eilaeku:n=>`Saatmata päevi: ${n}. Kirjutage meile.`,ohtN:'Õnnetus või oht',oht1:'Kui keegi on viga saanud või elu on ohus, helistage kohe 112.',oht112:'Helista 112',ohtKoht:'Teie objekt',oht2:'Siis helistage meile.',ohtRgk:'Helista RGK-le',oht3:'Saatke meile ka lühike teade.',ohtMis:'Mis juhtus?',ohtA:'Õnnetus',ohtB:'Ohtlik koht või töö',ohtT:'Paari sõnaga',ohtS:'Saada teade',ohtOk:'Teade on meil käes. Kui te ei ole veel helistanud, helistage kohe.',ohtV:'Teade ei läinud läbi. Helistage meile.',ohtVali:'Valige, mis juhtus.',sulge:'Sulge',haigeH:'Mida teha, kui olete haige',haige1:'Kui te ei ole meile veel öelnud, et tööle ei tule, helistage kohe.',haige2:'Võtke täna ühendust perearstiga ja küsige haigusleht. Kui perearsti ei ole, helistage nõuandetelefonile 1220.',haigeK:'Millal arvate, et tulete tagasi?',haigeS:'Saada kuupäev',haigeOk:'Aitäh! Kuupäev on kirjas. Saage terveks!',haigeV:'Valige homne või hilisem päev.',tahtH:'Minu tähtajad',tahtLeping:'Tööleping kuni',tahtTervis:'Tervisekontroll hiljemalt',ampsudH:'Tööpakkumised',ampsudP:'„Võtan“ on soov. Kes tööle läheb, kinnitame meie.',ampsTyhi:'Praegu ei ole teile sobivat pakkumist.',naidis:'Näidis, päris tööd ei ole',votan:'Võtan',eisaa:'Ei saa',eisaaS:'Ei saa siiski',bruto:'€/h bruto',vaja:n=>`Töölisi vaja: ${n}`,as_soovin:'Soov on saadetud. Ootame kinnitust.',as_eisaa:'Vastasite, et ei saa.',as_valitud:'Olete valitud. Tulge kindlasti.',as_tais:'Seekord valiti teised.',as_tyhistatud:'Töö jäi ära.',ampsLabi:'See pakkumine ei ole enam avatud.',ampsValitud:'Olete juba valitud. Kui te ei saa tulla, helistage meile.',tunnidNupp:'Tunnid',pakettNupp:'Tööle asumine',kysimus:'Küsimuste korral kirjutage või helistage:',
paigaldaH:'Pange RGK telefoni',paigaldaP:'Siis avaneb see ikoonist ja töötab ka ilma levita.',paigaldaN:'Paigalda äpp',
meeleN:'Tuleta mulle õhtul meelde',meeleP:'Kui tunnid on tööpäeva õhtul kirja panemata, tuleb telefoni teade.',meeleOn:'Meeldetuletus on sees.',meeleV:'Lülita välja',meeleViga:'Ei õnnestunud. Lubage telefonis RGK teavitused ja proovige uuesti.',
teretulemast:'Tere tulemast',teretulemastP:'Kui otsite tööd, täitke ankeet. Kui juba töötate meie juures, avage isiklik link, mille me teile saatsime.',ankeetN:'Täida tööankeet',
kasH:'Ankeet on käes',kasP:'Aitäh! Võtame ühendust, kui on teile sobiv töö. Kui tulete meile tööle, avanevad siinsamas lepingu andmed, juhised ja tunnid.',ankeetM:'Täida ankeet uuesti',
lopp:'Teie töö meie juures on lõppenud',loppP:'Aitäh tehtud töö eest! Oma tunde näete allpool. Kui soovite uuesti tööle tulla, täitke ankeet.',
vana:'See link enam ei kehti',vanaP:'Küsige meilt uus link.',laen:'Laen andmeid…',ootan:'Internetti ei ole. Avage äpp uuesti, kui levi on käes.',
saatmisel:'Saadan…',kohal:'Kõik on kohal',ootab:n=>`Ootab levi: ${n}`,
uus:'Pane päev kirja',muudan:'Muuda päeva',paev:'Mis päev?',tana:'Täna',eile:'Eile',muupaev:'Muu päev',muuobjekt:'Muu objekt',avaMarkus:'Lisa märkus',mis:'Kas olite tööl?',objekt:'Objekt',objektP:'Objekti nimi või koht',tunnid:'Mitu tundi?',louna:'Kas lõunapaus on tundide sees?',miks:'Miks ei olnud tööl?',markus:'Märkus',vaba:'(võib jätta tühjaks)',
salvesta:'Salvesta päev',salvestaM:'Salvesta muudatus',teine:'Lisa samale päevale teine objekt',maha:'Pool tundi vähem',juurde:'Pool tundi rohkem',korras:'Salvestatud.',kustutatud:'Päev on kustutatud.',
ek:'Eelmine kuu',jk:'Järgmine kuu',h:'h',kokku:(p,h)=>`${h} tundi, ${p} ${p===1?'tööpäev':'tööpäeva'}`,tyhi:'Selles kuus pole veel midagi kirjas.',
muuda:'Muuda',kustuta:'Kustuta',kindel:'Jah, kustuta',katkesta:'Jäta alles',saadetud:'Kohal',saatmata:'Ootab saatmist',kinni:'Kinnitatud',vigane:'Ei läinud läbi, vaadake üle',lsees:'lõuna sees',lmaha:'lõuna maha arvatud',puudus:'Ei olnud tööl',
parandas:k=>`RGK parandas ${k}`,lisas:k=>`RGK lisas ${k}`,oliEnne:'Enne oli',rgkKustutas:k=>`RGK kustutas ${k}`,kuiVale:'Kui see ei ole õige, kirjutage meile.',lukus:'See kuu on kinnitatud. Kui midagi on valesti, kirjutage meile.',
v_paev:'Valige tänane või varasem päev.',v_objekt:'Kirjutage, mis objektil töötasite.',v_topelt:'See objekt on sellel päeval juba kirjas. Muutke seda all nimekirjas.',v_tunnid:'Kirjutage tunnid, näiteks 8 või 8,5.',v_palju:'Selle päeva tunnid lähevad kokku üle 24.',v_louna:'Valige üks.',v_pohjus:'Valige põhjus.',v_lukus:'See kuu on juba kinnitatud.',
pakettH:'Tööle asumine',s1:'Andmed lepingu jaoks',s1p:'Lepingu ja töötamise registri kande jaoks. Andmed näeb ainult RGK Karu Grupp OÜ.',tehtudKp:'Saadetud',muudaAndmeid:'Saada andmed uuesti',saadaAndmed:'Saada andmed',
a_nimi:'Ees- ja perekonnanimi nagu dokumendis',a_ik:'Isikukood. Kui seda veel ei ole, siis sünniaeg',kleebiL:'Mul on isiklik link',kleebiP:'Kleepige link siia',kleebiN:'Ava',kleebiV:'See ei ole õige link. Kopeerige see sõnumist tervenisti.',puuduP:'Kirja panemata päevad',oo:'Öövahetus läheb selle päeva alla, millal vahetus algas.',ei_alga:'Tunnid avanevad siin esimesel tööpäeval.',a_elu:'Elukoha aadress',a_konto:'Pangakonto number (IBAN). Kui kontot veel ei ole, jätke tühjaks',a_epost:'E-post',a_luba:'Kas teil on elamisluba või viisa?',a_kaart:'Kas teil on ehitusplatsi töötajakaart?',a_riided:'Riiete ja jalanõude suurus',a_maks:'Kas arvestame maksuvaba tulu meie juures?',
l_ei:'Ei ole vaja',l_luba:'Elamisluba',l_viisa:'Viisa',jah:'Jah',ei:'Ei',lubaP:'Elamisloa või viisa pildid ja kaardi jaoks näopildi küsime eraldi.',
v_puudu:'Täitke nimi, elukoht ja kõik valikud.',v_isikukood:'Kontrollige isikukoodi (11 numbrit) või kirjutage sünniaeg kujul 12.05.1990.',v_konto:'Kontrollige kontonumbrit. See algab riigi tähega, näiteks EE.',v_vork:'Ei läinud läbi. Kontrollige internetti ja proovige uuesti.',
s2:'Tööleping',s2o:'Teeme lepingu teie andmetega. Allkirjastame enne esimest tööpäeva.',s2t:'Allkirjas',s3:'Ehitusplatsi töötajakaart',s3o:'Kui kaarti ei ole, tellime selle teile.',s3t:'Olemas',
s4:'Tööpäeva juhised',s4n:'Lugesin läbi ja sain aru',s4t:'Loetud',loe:'Loe juhiseid',
juhised:['Tulge õigeks ajaks. Kui jääte hiljaks või ei saa tulla, teatage meile enne tööpäeva algust.','Kandke objektil kiivrit, turvajalanõusid ja kõrgnähtavusriideid.','Alkoholi või narkootikume tarvitanuna tööle tulla ei tohi.','Pange tunnid iga päev siia äppi kirja. Kui objektil on ka paberist tunnileht, laske see kuu lõpus allkirjastada.','Kui töö on ohtlik, peatuge ja öelge töödejuhatajale. Õnnetuse korral helistage 112 ja siis meile.','Palga, puhkuse ja vabade päevade asjus kirjutage meile, mitte kliendile.'],
s5:'Esimene tööpäev',s5o:'Koha, kellaaja ja kontakti näete siin siis, kui töö on kinnitatud.',algus:'Algus',klient:'Klient',aadress:'Objekt',ametS:'Töö',koht:'Kogunemine',kontakt:'Kontakt objektil',kaasa:'Võtke kaasa isikut tõendav dokument ja töötajakaart.',rent:'See on renditöö: teie tööandja oleme meie ja tööd juhib klient.',kell:'kell',
s6:'Tööohutuse juhendamine objektil',s6o:'Tehakse enne töö algust. Ilma selleta tööd alustada ei tohi. Pärast juhendamist pange see siia kirja.',s6kes:'Kes juhendas?',s6kp:'Mis päeval?',s6n:'Mind juhendati',s6v:'Kirjutage juhendaja nimi ja õige päev.'},
ru:{kirjas:'Записано',katkestaM:'Отмена',eiTool:'Не был на работе',muudaP:'Изменить',tundi:h=>`Часов: ${h}`,mituN:'Отметить сразу несколько дней',mituP:'Нажмите на дни, которые хотите записать.',mituIga:'За каждый день',mituToo:n=>`Работал, сохранить (дней: ${n})`,mituHaige:n=>`Болел, сохранить (дней: ${n})`,mituOk:n=>`Сохранено дней: ${n}.`,salvestaE:'Сохранить вчерашний день',loppL:'Если какой-то день не записан, добавьте его здесь. Это можно сделать до',eilaeku:n=>`Не отправлено дней: ${n}. Напишите нам.`,ohtN:'Травма или опасность',oht1:'Если кто-то пострадал или есть угроза жизни, сразу звоните 112.',oht112:'Позвонить 112',ohtKoht:'Ваш объект',oht2:'Потом позвоните нам.',ohtRgk:'Позвонить в RGK',oht3:'Отправьте нам также короткое сообщение.',ohtMis:'Что случилось?',ohtA:'Несчастный случай',ohtB:'Опасное место или работа',ohtT:'В двух словах',ohtS:'Отправить сообщение',ohtOk:'Сообщение получено. Если вы ещё не звонили, позвоните сейчас.',ohtV:'Сообщение не отправлено. Позвоните нам.',ohtVali:'Выберите, что случилось.',sulge:'Закрыть',haigeH:'Что делать, если вы заболели',haige1:'Если вы ещё не сообщили нам, что не выйдете на работу, позвоните сейчас.',haige2:'Сегодня же свяжитесь с семейным врачом и попросите больничный лист. Если семейного врача нет, позвоните на консультационную линию 1220.',haigeK:'Когда вы думаете вернуться?',haigeS:'Отправить дату',haigeOk:'Спасибо! Дата записана. Выздоравливайте!',haigeV:'Выберите завтрашний или более поздний день.',tahtH:'Мои сроки',tahtLeping:'Трудовой договор до',tahtTervis:'Медосмотр не позднее',ampsudH:'Предложения работы',ampsudP:'«Беру» означает желание. Кто выйдет на работу, подтверждаем мы.',ampsTyhi:'Сейчас нет подходящего для вас предложения.',naidis:'Пример, настоящей работы нет',votan:'Беру',eisaa:'Не могу',eisaaS:'Всё-таки не могу',bruto:'€/ч брутто',vaja:n=>`Нужно рабочих: ${n}`,as_soovin:'Ответ отправлен. Ждите подтверждения.',as_eisaa:'Вы ответили, что не можете.',as_valitud:'Вы выбраны. Обязательно приходите.',as_tais:'В этот раз выбрали других.',as_tyhistatud:'Работа отменена.',ampsLabi:'Это предложение уже закрыто.',ampsValitud:'Вас уже выбрали. Если не можете прийти, позвоните нам.',tunnidNupp:'Часы',pakettNupp:'Выход на работу',kysimus:'Если есть вопросы, пишите или звоните:',
paigaldaH:'Установите RGK на телефон',paigaldaP:'Приложение откроется с иконки и будет работать даже без интернета.',paigaldaN:'Установить приложение',
meeleN:'Напоминать мне вечером',meeleP:'Если вечером рабочего дня часы не записаны, на телефон придёт уведомление.',meeleOn:'Напоминание включено.',meeleV:'Выключить',meeleViga:'Не получилось. Разрешите уведомления RGK в телефоне и попробуйте ещё раз.',
teretulemast:'Добро пожаловать',teretulemastP:'Если вы ищете работу, заполните анкету. Если уже работаете у нас, откройте личную ссылку, которую мы вам прислали.',ankeetN:'Заполнить анкету',
kasH:'Анкета получена',kasP:'Спасибо! Мы свяжемся с вами, когда будет подходящая работа. Если вы выйдете к нам на работу, здесь же откроются данные для договора, инструкции и часы.',ankeetM:'Заполнить анкету заново',
lopp:'Ваша работа у нас закончилась',loppP:'Спасибо за работу! Свои часы вы видите ниже. Если хотите снова у нас работать, заполните анкету.',
vana:'Эта ссылка больше не действует',vanaP:'Попросите у нас новую ссылку.',laen:'Загружаю данные…',ootan:'Нет интернета. Откройте приложение снова, когда появится связь.',
saatmisel:'Отправляю…',kohal:'Всё получено',ootab:n=>`Ждёт связи: ${n}`,
uus:'Записать день',muudan:'Изменить день',paev:'Какой день?',tana:'Сегодня',eile:'Вчера',muupaev:'Другой день',muuobjekt:'Другой объект',avaMarkus:'Добавить примечание',mis:'Вы были на работе?',objekt:'Объект',objektP:'Название объекта или место',tunnid:'Сколько часов?',louna:'Обед входит в эти часы?',miks:'Почему не были на работе?',markus:'Примечание',vaba:'(можно не заполнять)',
salvesta:'Сохранить день',salvestaM:'Сохранить изменение',teine:'Добавить второй объект за этот день',maha:'На полчаса меньше',juurde:'На полчаса больше',korras:'Сохранено.',kustutatud:'День удалён.',
ek:'Предыдущий месяц',jk:'Следующий месяц',h:'ч',kokku:(p,h)=>`Часов: ${h}, рабочих дней: ${p}`,tyhi:'В этом месяце пока ничего не записано.',
muuda:'Изменить',kustuta:'Удалить',kindel:'Да, удалить',katkesta:'Оставить',saadetud:'Получено',saatmata:'Ждёт отправки',kinni:'Подтверждено',vigane:'Не принято, проверьте',lsees:'обед входит',lmaha:'обед вычтен',puudus:'Не был(а) на работе',
parandas:k=>`Исправлено RGK ${k}`,lisas:k=>`Добавлено RGK ${k}`,oliEnne:'Было',rgkKustutas:k=>`Удалено RGK ${k}`,kuiVale:'Если это неверно, напишите нам.',lukus:'Этот месяц подтверждён. Если что-то неверно, напишите нам.',
v_paev:'Выберите сегодняшний или более ранний день.',v_objekt:'Напишите, на каком объекте вы работали.',v_topelt:'Этот объект за этот день уже записан. Измените его ниже в списке.',v_tunnid:'Напишите часы, например 8 или 8,5.',v_palju:'За этот день получается больше 24 часов.',v_louna:'Выберите один вариант.',v_pohjus:'Выберите причину.',v_lukus:'Этот месяц уже подтверждён.',
pakettH:'Выход на работу',s1:'Данные для договора',s1p:'Нужны для договора и записи в регистре работников. Данные видит только RGK Karu Grupp OÜ.',tehtudKp:'Отправлено',muudaAndmeid:'Отправить данные заново',saadaAndmed:'Отправить данные',
a_nimi:'Имя и фамилия, как в документе',a_ik:'Личный код (isikukood). Если его ещё нет, дата рождения',kleebiL:'У меня есть личная ссылка',kleebiP:'Вставьте ссылку сюда',kleebiN:'Открыть',kleebiV:'Это не та ссылка. Скопируйте её из сообщения целиком.',puuduP:'Незаписанные дни',oo:'Ночную смену записывайте на тот день, когда она началась.',ei_alga:'Часы откроются здесь в первый рабочий день.',a_elu:'Адрес проживания',a_konto:'Номер банковского счёта (IBAN). Если счёта ещё нет, оставьте пустым',a_epost:'Электронная почта',a_luba:'Есть ли у вас вид на жительство или виза?',a_kaart:'Есть ли у вас карта работника для стройки (töötajakaart)?',a_riided:'Размер одежды и обуви',a_maks:'Применять ли у нас необлагаемый минимум?',
l_ei:'Не нужно',l_luba:'Вид на жительство',l_viisa:'Виза',jah:'Да',ei:'Нет',lubaP:'Фото вида на жительство или визы и фото лица для карты мы попросим отдельно.',
v_puudu:'Заполните имя, адрес и выберите все ответы.',v_isikukood:'Проверьте личный код (11 цифр) или напишите дату рождения в виде 12.05.1990.',v_konto:'Проверьте номер счёта. Он начинается с букв страны, например EE.',v_vork:'Не отправилось. Проверьте интернет и попробуйте ещё раз.',
s2:'Трудовой договор',s2o:'Готовим договор по вашим данным. Подпишем до первого рабочего дня.',s2t:'Подписан',s3:'Карта работника для стройки',s3o:'Если карты нет, мы её закажем.',s3t:'Есть',
s4:'Правила рабочего дня',s4n:'Я всё прочитал(а) и понял(а)',s4t:'Прочитано',loe:'Прочитать правила',
juhised:['Приходите вовремя. Если опаздываете или не можете прийти, сообщите нам до начала рабочего дня.','На объекте носите каску, защитную обувь и сигнальную одежду.','Приходить на работу после алкоголя или наркотиков нельзя.','Записывайте часы в это приложение каждый день. Если на объекте есть бумажный табель, подпишите его в конце месяца.','Если работать опасно, остановитесь и скажите руководителю работ. При несчастном случае звоните 112, потом нам.','По вопросам зарплаты, отпуска и выходных пишите нам, а не клиенту.'],
s5:'Первый рабочий день',s5o:'Место, время и контакт появятся здесь, когда работа будет подтверждена.',algus:'Начало',klient:'Клиент',aadress:'Объект',ametS:'Работа',koht:'Место сбора',kontakt:'Контакт на объекте',kaasa:'Возьмите с собой документ и карту работника (töötajakaart).',rent:'Это арендная работа: ваш работодатель мы, а работой руководит клиент.',kell:'в',
s6:'Инструктаж по безопасности на объекте',s6o:'Проводится до начала работы. Без него начинать работу нельзя. После инструктажа отметьте это здесь.',s6kes:'Кто провёл инструктаж?',s6kp:'В какой день?',s6n:'Инструктаж проведён',s6v:'Напишите имя инструктора и правильный день.'},
en:{kirjas:'Saved',katkestaM:'Cancel',eiTool:'I was not at work',muudaP:'Change',tundi:h=>`${h} ${h==='1'?'hour':'hours'}`,mituN:'Mark several days at once',mituP:'Tap the days you want to add.',mituIga:'For each day',mituToo:n=>`I worked, save ${n} ${n===1?'day':'days'}`,mituHaige:n=>`I was sick, save ${n} ${n===1?'day':'days'}`,mituOk:n=>`${n} ${n===1?'day':'days'} saved.`,salvestaE:'Save yesterday',loppL:'If a day is missing, add it here. You can do this until',eilaeku:n=>`Days not sent: ${n}. Write to us.`,ohtN:'Accident or danger',oht1:'If someone is hurt or a life is in danger, call 112 now.',oht112:'Call 112',ohtKoht:'Your site',oht2:'Then call us.',ohtRgk:'Call RGK',oht3:'Send us a short message as well.',ohtMis:'What happened?',ohtA:'Accident',ohtB:'Dangerous place or work',ohtT:'In a few words',ohtS:'Send the message',ohtOk:'We have your message. If you have not called yet, call now.',ohtV:'The message was not sent. Call us.',ohtVali:'Choose what happened.',sulge:'Close',haigeH:'What to do when you are sick',haige1:'If you have not told us yet that you are not coming to work, call now.',haige2:'Contact your family doctor today and ask for a sick leave certificate (haigusleht). If you do not have a family doctor, call the advice line 1220.',haigeK:'When do you think you will be back?',haigeS:'Send the date',haigeOk:'Thank you! The date is saved. Get well soon!',haigeV:'Choose tomorrow or a later day.',tahtH:'My deadlines',tahtLeping:'Contract until',tahtTervis:'Health check by',ampsudH:'Job offers',ampsudP:'“I want it” is a request. We confirm who goes to work.',ampsTyhi:'There is no suitable offer for you right now.',naidis:'Example, not a real job',votan:'I want it',eisaa:'I cannot',eisaaS:'I cannot after all',bruto:'€/h gross',vaja:n=>`Workers needed: ${n}`,as_soovin:'Request sent. Wait for our confirmation.',as_eisaa:'You answered that you cannot.',as_valitud:'You are chosen. Please be there.',as_tais:'Others were chosen this time.',as_tyhistatud:'The job was cancelled.',ampsLabi:'This offer is no longer open.',ampsValitud:'You are already chosen. If you cannot come, call us.',tunnidNupp:'Hours',pakettNupp:'Starting work',kysimus:'If you have questions, write or call:',
paigaldaH:'Put RGK on your phone',paigaldaP:'It then opens from an icon and works without a signal too.',paigaldaN:'Install the app',
meeleN:'Remind me in the evening',meeleP:'If your hours are not filled in on the evening of a working day, you get a notification on your phone.',meeleOn:'The reminder is on.',meeleV:'Turn off',meeleViga:'That did not work. Allow RGK notifications on your phone and try again.',
teretulemast:'Welcome',teretulemastP:'If you are looking for work, fill in the form. If you already work with us, open the personal link we sent you.',ankeetN:'Fill in the job form',
kasH:'We have your form',kasP:'Thank you! We will contact you when we have suitable work. If you come to work with us, your contract details, instructions and hours will open right here.',ankeetM:'Fill in the form again',
lopp:'Your work with us has ended',loppP:'Thank you for your work! Your hours are below. If you would like to work with us again, fill in the form.',
vana:'This link no longer works',vanaP:'Ask us for a new link.',laen:'Loading…',ootan:'There is no internet. Open the app again when you have a signal.',
saatmisel:'Sending…',kohal:'Everything received',ootab:n=>`Waiting for signal: ${n}`,
uus:'Add a day',muudan:'Change a day',paev:'Which day?',tana:'Today',eile:'Yesterday',muupaev:'Another day',muuobjekt:'Another site',avaMarkus:'Add a note',mis:'Were you at work?',objekt:'Site',objektP:'Name of the site or place',tunnid:'How many hours?',louna:'Is the lunch break included in the hours?',miks:'Why were you not at work?',markus:'Note',vaba:'(optional)',
salvesta:'Save the day',salvestaM:'Save the change',teine:'Add a second site for the same day',maha:'Half an hour less',juurde:'Half an hour more',korras:'Saved.',kustutatud:'The day is deleted.',
ek:'Previous month',jk:'Next month',h:'h',kokku:(p,h)=>`${h} hours, ${p} ${p===1?'working day':'working days'}`,tyhi:'Nothing is filled in for this month yet.',
muuda:'Change',kustuta:'Delete',kindel:'Yes, delete',katkesta:'Keep',saadetud:'Received',saatmata:'Waiting to be sent',kinni:'Confirmed',vigane:'Not accepted, please check',lsees:'lunch included',lmaha:'lunch deducted',puudus:'Not at work',
parandas:k=>`Corrected by RGK ${k}`,lisas:k=>`Added by RGK ${k}`,oliEnne:'Before',rgkKustutas:k=>`Deleted by RGK ${k}`,kuiVale:'If this is wrong, write to us.',lukus:'This month is confirmed. If something is wrong, write to us.',
v_paev:'Choose today or an earlier day.',v_objekt:'Write which site you worked on.',v_topelt:'This site is already filled in for this day. Change it in the list below.',v_tunnid:'Write the hours, for example 8 or 8.5.',v_palju:'The hours for this day add up to more than 24.',v_louna:'Choose one.',v_pohjus:'Choose a reason.',v_lukus:'This month is already confirmed.',
pakettH:'Starting work',s1:'Details for the contract',s1p:'For the contract and the employment register. Only RGK Karu Grupp OÜ sees these details.',tehtudKp:'Sent',muudaAndmeid:'Send the details again',saadaAndmed:'Send the details',
a_nimi:'First and last name as in your document',a_ik:'Estonian personal code (isikukood). If you do not have one yet, your date of birth',kleebiL:'I have a personal link',kleebiP:'Paste the link here',kleebiN:'Open',kleebiV:'This is not the right link. Copy all of it from the message.',puuduP:'Days not filled in',oo:'Put a night shift under the day it started.',ei_alga:'Hours open here on your first working day.',a_elu:'Home address',a_konto:'Bank account number (IBAN). If you do not have an account yet, leave it empty',a_epost:'Email',a_luba:'Do you have a residence permit or a visa?',a_kaart:'Do you have a construction site worker card (töötajakaart)?',a_riided:'Clothing and shoe size',a_maks:'Should we apply your tax-free allowance?',
l_ei:'Not needed',l_luba:'Residence permit',l_viisa:'Visa',jah:'Yes',ei:'No',lubaP:'We will ask separately for photos of your residence permit or visa and a photo of your face for the card.',
v_puudu:'Fill in your name and address and answer all the choices.',v_isikukood:'Check the personal code (11 digits) or write your date of birth like this: 12.05.1990.',v_konto:'Check the account number. It starts with country letters, for example EE.',v_vork:'It was not sent. Check your internet and try again.',
s2:'Employment contract',s2o:'We prepare the contract with your details. We sign it before your first working day.',s2t:'Signed',s3:'Construction site worker card',s3o:'If you do not have a card, we order one for you.',s3t:'You have it',
s4:'Working day rules',s4n:'I have read and understood this',s4t:'Read',loe:'Read the rules',
juhised:['Come on time. If you are late or cannot come, tell us before the working day starts.','On site, wear a helmet, safety shoes and high-visibility clothing.','You must not come to work after using alcohol or drugs.','Fill in your hours in this app every day. If the site also has a paper timesheet, get it signed at the end of the month.','If the work is dangerous, stop and tell the site manager. If there is an accident, call 112 and then us.','About pay, holiday and days off, write to us, not to the client.'],
s5:'First working day',s5o:'You will see the place, time and contact here when the work is confirmed.',algus:'Start',klient:'Client',aadress:'Site',ametS:'Work',koht:'Meeting point',kontakt:'Contact on site',kaasa:'Bring your identity document and worker card.',rent:'This is temporary agency work: we are your employer and the client directs the work.',kell:'at',
s6:'Safety briefing on site',s6o:'This is done before work starts. You must not start work without it. After the briefing, fill it in here.',s6kes:'Who gave the briefing?',s6kp:'On what day?',s6n:'I was briefed',s6v:'Write the name of the person who briefed you and the correct day.'}};
const AMET_EN={'Abitööline':'general labourer','Armeerija':'rebar fixer','Betoneerija':'concrete worker','Elektrik':'electrician','Fassaaditööline':'facade worker','Keevitaja':'welder','Lihvija':'grinder','Lukksepp':'metal fitter','Maaler':'painter','Müürsepp':'bricklayer','Puusepp':'carpenter','Santehnik':'plumber','Üldehitaja':'general builder'};
const AMET_RU={'Abitööline':'подсобный рабочий','Armeerija':'арматурщик','Betoneerija':'бетонщик','Elektrik':'электрик','Fassaaditööline':'фасадчик','Keevitaja':'сварщик','Lihvija':'шлифовщик','Lukksepp':'слесарь','Maaler':'маляр','Müürsepp':'каменщик','Puusepp':'плотник','Santehnik':'сантехник','Üldehitaja':'рабочий на общестроительные работы'};
const KUUD={et:'Jaanuar Veebruar Märts Aprill Mai Juuni Juuli August September Oktoober November Detsember'.split(' '),ru:'Январь Февраль Март Апрель Май Июнь Июль Август Сентябрь Октябрь Ноябрь Декабрь'.split(' '),en:'January February March April May June July August September October November December'.split(' ')};
const NADAL={et:'E T K N R L P'.split(' '),ru:'Пн Вт Ср Чт Пт Сб Вс'.split(' '),en:'Mon Tue Wed Thu Fri Sat Sun'.split(' ')};
const V={liik:[['too','Jah','Да','Yes'],['puudu','Ei','Нет','No']],louna:[['sees','Jah, on sees','Да, входит','Yes, included'],['maha','Ei, on maha arvatud','Нет, вычтен','No, deducted']],
pohjus:[['haige','Haige','Болезнь','Sick'],['vaba','Vaba päev','Выходной','Day off'],['seis','Objektil polnud tööd','На объекте не было работы','No work on site'],['muu','Muu põhjus','Другая причина','Other reason']]};
const $=i=>document.getElementById(i),puhas=s=>String(s).replace(/\s+/g,' ').trim();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
const tana=()=>iso(new Date()),eile=()=>{const d=new Date();d.setDate(d.getDate()-1);return iso(d)};
const kp=p=>p.slice(0,10).split('-').reverse().join('.'),arv=h=>String(Math.round(h*100)/100).replace('.',',');
const nadalapaev=p=>{const [a,k,d]=p.split('-').map(Number);return (new Date(a,k-1,d).getDay()+6)%7};
function loeTunnid(s){s=s.trim().replace(',','.');const m=s.match(/^(\d{1,2}):([0-5]\d)$/);const h=m?+m[1]+m[2]/60:/^\d{1,2}(\.\d{1,2})?$/.test(s)?+s:NaN;return h>0&&h<=24?Math.round(h*100)/100:NaN}

// Telefonis on: isiklik võti, viimane seis serverist ja päevad, mis ootavad saatmist.
// #e= avab mehe äpi juhile ajutiselt, nii et telefonis midagi ei muutu.
// #a= tuleb kodulehe ankeedist. Kui telefonis on juba kellegi võti, jääb see alles.
const m=location.hash.match(/^#([mea])=([0-9a-f]{40})(et|ru|en)?$/),ajutine=m?.[1]==='e';
let S={ootel:{},...(ajutine?{}:RGK.loe())};
if(m&&m[2]!==S.v&&!(m[1]==='a'&&S.v)){
  // Teise mehe link samas telefonis: eelmise mehe saatmata päevad jäävad alles ja lähevad oma nime alt.
  vahetaMees(m[2],ajutine?'et':m[3]||S.keel)}
function vahetaMees(v,k){const muud={...S.muud},n=Object.keys(S.ootel).length;if(S.v&&n)muud[S.v]=S.ootel;
  S={v,ootel:muud[v]||{},keel:k,j:S.j,muud,vana:n&&S.seis?{v:S.v,nimi:S.seis.nimi}:S.vana};delete S.muud[v]}
if(location.hash)try{history.replaceState(null,'',location.pathname)}catch{}
let keel=S.keel in T?S.keel:{et:'et',ru:'ru',uk:'ru',be:'ru'}[(navigator.language||'et').slice(0,2).toLowerCase()]||'en';
let kuu=tana().slice(0,7),muudan=null,puudutatud=false,kustutan=null,avatud=tana(),vaade='',viga='',saadan=false,uuesti=false,kysitud=false,paigaldus=null,vorm,muuP=false,muuO=false,muuM=false;
const t=()=>T[keel],nr=()=>({et:1,ru:2,en:3})[keel],silt=(r,k)=>V[r].find(x=>x[0]===k)?.[nr()]||'';
const hoia=()=>ajutine||RGK.hoia({...S,j:RGK.loe().j,keel}),seis=()=>S.seis||null;
function elus(){const r=new Map((seis()?.tunnid||[]).map(k=>[k.id,k]));
  for(const [id,k] of Object.entries(S.ootel))k.kustuta?r.delete(id):r.set(id,{...k,id,ootab:true});
  return [...r.values()].sort((a,b)=>a.p<b.p?-1:a.p>b.p?1:a.id<b.id?-1:1)}
// Lõpetanud mees saab veel mõne päeva puuduvaid tunde lisada.
const lisada=()=>seis()?.roll==='lopetanud'&&!!seis().lisada,saabLisada=()=>seis()?.roll==='tootaja'||lisada();
const lukus=q=>(seis()?.tunnid||[]).some(k=>k.kinni&&!k.kl&&k.p.startsWith(q));

async function sync(){
  if(!S.v)return joonista();
  if(saadan){uuesti=true;return}
  saadan=true;joonistaSeis();let vastus;
  try{
    const valik=Object.entries(S.ootel).filter(([,k])=>!k.viga).slice(0,100),votme=S.v;
    if(valik.length){
      const enne=Object.fromEntries(valik.map(([id,k])=>[id,JSON.stringify(k)]));
      const r=await RGK.kysi({a:'tunnid',v:votme,kirjed:valik.map(([id,k])=>({...k,id}))});
      for(const id in enne){const k=S.ootel[id];if(!k||JSON.stringify(k)!==enne[id])continue; // vahepeal muudetud päev läheb järgmisel korral
        if(r.tulemus[id]==='vigane')k.viga=true;else{delete S.ootel[id];if(r.tulemus[id]==='lukus')$('teade').textContent=t().lukus}}
      vastus=r.vaade;
    }else{const {ok,...v}=await RGK.kysi({a:'seis',v:votme});vastus=v}
    const v=vastus;
    if(S.seis&&S.seis.roll!==v.roll||!S.seis)vaade='';
    S.seis=v;viga='';hoia();
    for(const [k,o] of Object.entries(S.muud||{})){try{await RGK.kysi({a:'tunnid',v:k,kirjed:Object.entries(o).map(([id,x])=>({...x,id}))});delete S.muud[k];hoia()}catch(x){if(x.vastus&&['voti','roll'].includes(x.message)){if(x.message==='voti'&&S.vana?.v===k&&S.vana.nimi===v.nimi){Object.assign(S.ootel,o);uuesti=true}delete S.muud[k];hoia()}}}
  }catch(x){viga=x.vastus&&x.message==='voti'?'voti':'vork';
    if(x.vastus&&x.message==='roll')try{const {ok,...v}=await RGK.kysi({a:'seis',v:S.v});S.seis=v;viga='';vaade='';hoia()}catch{}}
  saadan=false;kysitud=true;joonista(true);
  if(uuesti){uuesti=false;sync()}
}
function joonistaSeis(){const s=t(),n=Object.keys(S.ootel).length;
  $('seis-nimi').textContent=S.v&&viga!=='voti'?seis()?.nimi||'':'';
  $('seis-sync').textContent=!S.v||!seis()||viga==='voti'?'':saadan?s.saatmisel:n?viga!=='vork'&&seis().roll==='lopetanud'&&!lisada()?s.eilaeku(n):s.ootab(n):viga?'':s.kohal}
// tasa: ainult andmed vahetuvad, pooleli vormi ei puututa
function joonista(tasa){
  const s=t(),x=seis(),halb=viga==='voti',tootaja=!halb&&(x?.roll==='tootaja'||x?.roll==='lopetanud');
  document.documentElement.lang=keel;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=s[e.dataset.t]);
  for(const k of ['et','ru','en'])$('k-'+k).setAttribute('aria-pressed',k===keel);
  joonistaSeis();
  const vv=halb?['vana','vanaP','']:!S.v?['teretulemast','teretulemastP','ankeetN']:!x?[kysitud?'ootan':'laen','','']:x.roll==='kandidaat'?['kasH','kasP','ankeetM']:x.roll==='lopetanud'?['lopp','loppP','ankeetM']:null;
  $('vastuvott').hidden=!vv;
  if(vv){$('vv-pealkiri').textContent=s[vv[0]];$('vv-tekst').textContent=(vv[1]?s[vv[1]]:'')+(vv[0]==='lopp'&&lisada()?` ${s.loppL} ${kp(pluss(x.lopp,7))}.`:'');$('vv-ankeet').hidden=!vv[2];$('vv-ankeet').textContent=vv[2]?s[vv[2]]:'';$('vv-ankeet').href='ankeet.html#'+keel;$('vv-abi').textContent=''}
  $('juhile').hidden=ajutine||!S.j;
  $('kleebi').hidden=!!S.v&&!halb;
  $('paigalda').hidden=!paigaldus||!S.v;
  const td=!halb&&x?.tahtajad||[];$('tahtajad').hidden=!td.length;$('tahtajad-read').innerHTML=td.map(([n,p])=>`<tr><td>${n==='leping'?s.tahtLeping:n==='tervis'?s.tahtTervis:esc(n)}</td><td>${kp(p)}</td></tr>`).join('');
  joonistaMeele(x);joonistaAmpsud(halb?null:x);
  const pk=x?.roll==='tootaja'&&!halb?x.pakett:null;
  if(!vaade&&x)vaade=pk&&!pk.juhend?'pakett':'tunnid';
  if(!pk)vaade='tunnid';
  $('vaated').hidden=!pk;for(const v of ['tunnid','pakett'])$('v-'+v).setAttribute('aria-pressed',vaade===v);
  // Uus mees, kelle esimene tööpäev on ees: tunde veel ei ole vaja.
  const ees=pk&&pk.algus>tana()&&!elus().length;if(ees){vaade='pakett';$('vaated').hidden=true}
  $('vaade-tunnid').hidden=!tootaja||vaade!=='tunnid';$('vaade-pakett').hidden=!pk||vaade!=='pakett';
  $('lisa').hidden=!saabLisada();
  $('oht-riba').hidden=$('oht').open||ajutine||halb||x?.roll!=='tootaja';document.body.classList.toggle('ribaga',!$('oht-riba').hidden);
  if(tootaja){if(!vorm){const p=algPaev();kuu=p.slice(0,7);valiPaev(p,true)};if(!tasa)puhastaVead();
    if(tasa&&!puudutatud&&!muudan)uusVorm(vorm.paev);
    if(!tasa||!puudutatud)joonistaVorm();joonistaPuudu();joonistaKuu()}
  if(pk&&!(tasa&&$('sammud').contains(document.activeElement)&&/INPUT/.test(document.activeElement.tagName)))joonistaPakett(pk);
}

/* ---- tunnid ---- */
// Viimase 35 päeva tööpäevad (sama piir on serveris), mille kohta ei ole midagi kirjas. Loetakse esimesest kirjest või esimesest tööpäevast.
function puuduvad(){const r=elus(),on=new Set(r.map(k=>k.p)),a=seis()?.pakett?.algus,esimene=[r[0]?.p,a].filter(Boolean).sort()[0],n=[];
  if(!esimene||!saabLisada())return n;const lopp=lisada()?seis().lopp:'';
  for(let i=35;i>0;i--){const d=new Date();d.setDate(d.getDate()-i);const p=iso(d);if(p>=esimene&&(!lopp||p<=lopp)&&!on.has(p)&&!RGK.vaba(p)&&!lukus(p.slice(0,7)))n.push(p)}return n}
// Mitu puuduvat päeva korraga: mees valib päevad ise, midagi ei ole ette valitud.
let mitu=null;
const mituRead=()=>[...mitu].sort().map(p=>({p,o:tavaObjekt(p),h:tavaTunnid(p)}));
function joonistaPuudu(){const s=t(),n=puuduvad();$('puudu-paevad').hidden=!n.length;if(mitu){mitu=new Set([...mitu].filter(p=>n.includes(p)));if(n.length<2)mitu=null}
  $('mitu-nupp').hidden=n.length<2;$('mitu-nupp').textContent=mitu?s.katkestaM:s.mituN;$('mitu-abi').hidden=!mitu||!!mitu.size;$('mitu').hidden=!mitu?.size;
  if(mitu?.size){const R=mituRead(),l=viimane()?.l,saab=l&&R.every(r=>r.o&&r.h);$('mitu-sisu').hidden=$('mitu-too').hidden=!saab;
    $('mitu-sisu').textContent=saab?`${s.mituIga}: ${[...new Set(R.map(r=>`${r.o}, ${s.tundi(r.h)}`))].join('; ')}, ${l==='sees'?s.lsees:s.lmaha}`:'';$('mitu-too').textContent=s.mituToo(mitu.size);$('mitu-haige').textContent=s.mituHaige(mitu.size)}
  $('puudu-read').innerHTML=n.map(p=>`<button type="button" data-p="${p}" aria-pressed="${mitu?mitu.has(p):p===vorm.paev}">${NADAL[keel][nadalapaev(p)]} ${kp(p).slice(0,5)}</button>`).join('')}
function valikud(r,k){$(r).innerHTML=V[r].map(x=>`<label><input type="radio" name="${r}" id="${r}-${x[0]}" value="${x[0]}"${x[0]===k?' checked':''}><span>${x[nr()]}</span></label>`).join('')}
// Tavaline päev on kokku võetud ühe reana ja "Salvesta" on kohe näha. Vorm avaneb nupust "Muuda" või siis, kui midagi on veel teadmata.
let vormLahti=false;
const koondina=()=>!vormLahti&&!puudutatud&&(!!muudan||!!(vorm.objekt&&vorm.tunnid&&vorm.louna));
function joonistaKoond(){const s=t(),k=koondina(),r=muudan&&elus().find(x=>x.id===muudan),kinni=!!r?.kinni||lukus(vorm.paev.slice(0,7)),p=vorm.paev;
  $('koond').hidden=!k;$('valjad').hidden=k;$('koond-nupud').hidden=!k||kinni;$('koond-ei').hidden=!!muudan;$('vormi-pealkiri').hidden=k;$('salvesta').hidden=k&&(!!muudan||kinni);$('teine').hidden=!muudan||kinni||vorm.liik!=='too';
  if(!k)return;$('koond-paev').textContent=(p===tana()?s.tana+', ':p===eile()?s.eile+', ':'')+NADAL[keel][nadalapaev(p)]+' '+kp(p).slice(0,5);
  $('koond-sisu').textContent=vorm.liik==='too'?`${vorm.objekt}, ${s.tundi(vorm.tunnid)}, ${vorm.louna==='sees'?s.lsees:s.lmaha}`:s.puudus+': '+silt('pohjus',vorm.pohjus).toLowerCase();
  $('koond-kirjas').textContent=muudan?'✓ '+s.kirjas:''}
function avaVorm(){vormLahti=true;joonistaKoond()}
function joonistaVorm(){const s=t();if(haigeId&&muudan!==haigeId)naitaHaige('');
  $('vormi-pealkiri').textContent=muudan?s.muudan:s.uus;$('salvesta').textContent=muudan?s.salvestaM:vorm.paev===eile()?s.salvestaE:s.salvesta;$('teine').hidden=!muudan;
  $('objekt').placeholder=s.objektP;$('maha').setAttribute('aria-label',s.maha);$('juurde').setAttribute('aria-label',s.juurde);
  $('paev').max=tana();$('paev').value=vorm.paev;
  $('tana').setAttribute('aria-pressed',vorm.paev===tana());$('eile').setAttribute('aria-pressed',vorm.paev===eile());
  const muu=muuP||vorm.paev!==tana()&&vorm.paev!==eile();$('muupaev').setAttribute('aria-pressed',muu);$('paev-kast').hidden=!muu;$('oo').hidden=!muu&&vorm.paev!==eile();
  $('markus-kast').hidden=!vorm.markus&&!muuM;$('ava-markus').hidden=!$('markus-kast').hidden;
  for(const r in V)valikud(r,vorm[r]);liigiOsa();
  for(const i of ['objekt','tunnid','markus'])$(i).value=vorm[i];joonistaObjektid();joonistaKoond()}
const liigiOsa=()=>{$('too').hidden=vorm.liik!=='too';$('puudu').hidden=vorm.liik!=='puudu'};
function joonistaObjektid(){const o=[...new Set([paketiObjekt(vorm.paev),...elus().filter(k=>k.liik==='too').reverse().map(k=>k.o)].filter(Boolean))].slice(0,4);
  $('objektid').innerHTML=o.map(x=>`<button type="button" data-o="${esc(x)}" aria-pressed="${!muuO&&x===puhas(vorm.objekt)}">${esc(x)}</button>`).join('')+(o.length?`<button type="button" data-muu="1" aria-pressed="${muuO||!o.includes(puhas(vorm.objekt))}">${t().muuobjekt}</button>`:'');
  $('objekt').hidden=!!o.length&&!muuO&&o.includes(puhas(vorm.objekt))}
const kuuSumma=r=>{const x=r.filter(k=>k.liik==='too');return [new Set(x.map(k=>k.p)).size,x.reduce((s,k)=>s+k.h,0)]};
function joonistaKuu(){
  const s=t(),[a,k]=kuu.split('-').map(Number),n=new Date(a,k,0).getDate(),ees=(new Date(a,k-1,1).getDay()+6)%7,tn=tana(),read=elus().filter(x=>x.p.startsWith(kuu)),kinni=lukus(kuu)||!saabLisada();
  $('kuu-nimi').textContent=KUUD[keel][k-1]+' '+a;$('jargmine').disabled=kuu>=tn.slice(0,7);
  $('eelmine').setAttribute('aria-label',s.ek);$('jargmine').setAttribute('aria-label',s.jk);
  const [p,h]=kuuSumma(read);$('summa').textContent=read.length?s.kokku(p,arv(h)):s.tyhi;
  let html=NADAL[keel].map(x=>`<i>${x}</i>`).join('');
  for(let d=1;d<=n;d++){const q=`${kuu}-${String(d).padStart(2,'0')}`,r=read.filter(x=>x.p===q),tood=r.filter(x=>x.liik==='too');
    const sisu=tood.length?arv(tood.reduce((z,x)=>z+x.h,0)):r.length?'0':'';
    const kl=[tood.length?'tood':r.length?'puudu':nadalapaev(q)>4?'np':'',q===vorm.paev?'valitud':''].join(' ').trim();
    html+=`<button type="button" data-p="${q}" class="${kl}"${d===1?` style="grid-column:${ees+1}"`:''}${q>tn||kinni?' disabled':''} aria-label="${kp(q)}${sisu?', '+sisu+' '+s.h:''}">${d}<b>${sisu}</b></button>`}
  $('kalender').innerHTML=html;
  const oli=x=>`${NADAL[keel][nadalapaev(x.p)]} ${kp(x.p)}, ${x.liik==='too'?`${esc(x.o)}, ${arv(x.h)} ${s.h}, ${x.l==='sees'?s.lsees:s.lmaha}`:s.puudus+': '+silt('pohjus',x.r).toLowerCase()}`;
  $('loend').innerHTML=(seis()?.juhtKustutas||[]).filter(x=>x.oli.p.startsWith(kuu)).map(x=>`<div class="kirje" style="display:block"><p class="hoia">${s.rgkKustutas(kp(x.aeg.slice(0,10)))}</p><p>${s.oliEnne}: ${oli(x.oli)}</p><p class="a">${s.kuiVale}</p></div>`).join('')+read.reverse().map(x=>{const id=esc(x.id);return `<div class="kirje" style="display:block"><p class="y"><span>${NADAL[keel][nadalapaev(x.p)]} ${kp(x.p)}</span><span>${x.liik==='too'?arv(x.h):0} ${s.h}</span></p>
<p>${x.liik==='too'?esc(x.o)+', '+(x.l==='sees'?s.lsees:s.lmaha):s.puudus+': '+silt('pohjus',x.r).toLowerCase()}</p>${x.m?`<p class="a">${esc(x.m)}</p>`:''}${x.juht?`<p class="a">${x.juht.oli?`${s.parandas(kp(x.juht.aeg.slice(0,10)))}. ${s.oliEnne}: ${oli(x.juht.oli)}. `:s.lisas(kp(x.juht.aeg.slice(0,10)))+'. '}${s.kuiVale}</p>`:''}
<div><span class="a">${x.viga?s.vigane:x.ootab?s.saatmata:x.kinni&&!x.juht||lukus(x.p.slice(0,7))?s.kinni:s.saadetud}</span>${kinni||x.kinni?'':kustutan===x.id?`<button type="button" class="link" data-kindel="${id}">${s.kindel}</button><button type="button" class="link" data-jata="1">${s.katkesta}</button>`:`<button type="button" class="link" data-muuda="${id}">${s.muuda}</button><button type="button" class="link" data-kustuta="${id}">${s.kustuta}</button>`}</div></div>`}).join('')}
const puhastaVead=()=>document.querySelectorAll('#vorm .err').forEach(e=>e.textContent='');
const viimane=()=>elus().filter(k=>k.liik==='too').at(-1),pluss=(p,n)=>{const [a,k,d]=p.split('-').map(Number);return iso(new Date(a,k-1,d+n))};
// Paketi aadress on objekti nimi alates paketi esimesest tööpäevast.
function paketiObjekt(p){const k=seis()?.pakett;return k?.algus&&p>=k.algus&&k.info?.aadress?puhas(k.info.aadress).slice(0,80):''}
// Objekt tuleb viimasest tööpäevast samal objektil. Kui vahepeal algas uus pakett, vana nime ei pakuta.
function tavaObjekt(p){const a=seis()?.pakett?.algus||'',r=elus().filter(k=>k.liik==='too'&&(!a||(k.p>=a)===(p>=a))),v=r.at(-1);
  return v?r.filter(k=>k.p===v.p).reduce((x,k)=>k.h>x.h?k:x).o:paketiObjekt(p)}
// Tavalised tunnid: kõige sagedasem viimase kümne ühe objektiga päeva seas. Lühike või kahe objektiga päev neid ei muuda.
function tavaTunnid(p){const P={};for(const k of elus())if(k.liik==='too')(P[k.p]??=[]).push(k.h);
  const h=Object.keys(P).filter(d=>d!==p).sort().reverse().map(d=>P[d]).filter(x=>x.length===1).slice(0,10).map(x=>x[0]),n=x=>h.filter(y=>y===x).length;
  const tava=h.length?h.reduce((a,x)=>n(x)>n(a)?x:a):8,jaab=tava-(P[p]||[]).reduce((z,x)=>z+x,0);return jaab>0?arv(jaab):''}
// Hommikul on kirja panemata eilne päev see, mida mees tahab: nii läheb ka öövahetus õige päeva alla.
let paevIse=false;
function algPaev(){const e=eile(),r=elus(),on=p=>r.some(k=>k.p===p),a=[r[0]?.p,seis()?.pakett?.algus].filter(Boolean).sort()[0];paevIse=false;
  if(lisada())return puuduvad().at(-1)||(r.at(-1)?.p??seis().lopp);
  if(new Date().getHours()<12&&a&&e>=a&&!on(e)&&!on(tana())&&!lukus(e.slice(0,7))&&(!RGK.vaba(e)||RGK.vaba(tana()))){paevIse=true;return e}
  return tana()}
function uusVorm(p){muuP=muuO=muuM=false;const v=viimane();muudan=null;puudutatud=false;vorm={paev:p,liik:'too',objekt:tavaObjekt(p),tunnid:tavaTunnid(p),louna:v?.l||'',pohjus:'',markus:''}}
function avaKirje(k){muuP=muuO=muuM=false;const v=viimane();muudan=k.id;puudutatud=false;vorm={paev:k.p,liik:k.liik,objekt:k.o||tavaObjekt(k.p),tunnid:k.h?arv(k.h):tavaTunnid(k.p),louna:k.l||v?.l||'',pohjus:k.r||'',markus:k.m||''}}
function valiPaev(p,ara){const k=elus().find(x=>x.p===p);k?avaKirje(k):uusVorm(p);if(ara)return;puhastaVead();$('teade').textContent='';joonistaVorm();joonistaPuudu();joonistaKuu()}
const keri=i=>{$(i).focus({preventScroll:true});$(i).scrollIntoView()};
$('koond-muuda').onclick=()=>{avaVorm();$('vormi-pealkiri').hidden=false;keri('lisa')};
$('koond-ei').onclick=()=>{if(paevIse&&vorm.paev===eile()){paevIse=false;vorm.paev=tana()}vormLahti=true;vorm.liik='puudu';puudutatud=true;joonistaVorm();$('pohjus-haige').focus()};
$('mitu-nupp').onclick=()=>{mitu=mitu?null:new Set();joonistaPuudu()};
function salvestaMitu(tee){const id0=eile(),n=mitu.size,uued=mituRead().map(r=>[uusId(),{...tee(r),p:r.p,m:''}]);for(const [id,k] of uued)S.ootel[id]=k;mitu=null;hoia();vormLahti=false;const p=algPaev();kuu=p.slice(0,7);valiPaev(p);$('teade').textContent=t().mituOk(n);
  const h=uued.filter(([,k])=>k.r==='haige'&&k.p>=id0).at(-1);if(h)naitaHaige(h[0]);keri('lisa');sync()}
$('mitu-too').onclick=()=>salvestaMitu(r=>({liik:'too',o:r.o,h:loeTunnid(r.h),l:viimane().l}));
$('mitu-haige').onclick=()=>salvestaMitu(()=>({liik:'puudu',r:'haige'}));
$('puudu-read').onclick=e=>{const p=e.target.dataset.p;if(p&&mitu){mitu.has(p)?mitu.delete(p):mitu.add(p);joonistaPuudu()}else if(p){vormLahti=false;kuu=p.slice(0,7);valiPaev(p);keri('lisa')}};
$('tana').onclick=()=>{paevIse=false;kuu=tana().slice(0,7);valiPaev(tana())};$('eile').onclick=()=>{paevIse=false;kuu=eile().slice(0,7);valiPaev(eile())};
$('muupaev').onclick=()=>{muuP=true;joonistaVorm();$('paev').focus();try{$('paev').showPicker()}catch{}};
$('ava-markus').onclick=()=>{muuM=true;$('markus-kast').hidden=false;$('ava-markus').hidden=true;$('markus').focus()};
$('paev').onchange=()=>{paevIse=false;const p=$('paev').value;if(!p)return;if((muudan||!puudutatud)&&p<=tana()){kuu=p.slice(0,7);valiPaev(p)}else{vorm.paev=p;puudutatud=true;puhastaVead();joonistaVorm()}};
$('vorm').addEventListener('change',e=>{const r=e.target.name;if(!V[r])return;vorm[r]=e.target.value;puudutatud=true;liigiOsa();
  // Kes hommikul märgib, et tööl ei ole, räägib tänasest päevast.
  if(r==='liik'&&vorm.liik==='puudu'&&paevIse&&vorm.paev===eile()){paevIse=false;vorm.paev=tana();joonistaVorm();$('liik-puudu').focus()}if($('e-'+r))$('e-'+r).textContent=''});
$('vorm').addEventListener('input',e=>{const i=e.target.id;if($('e-'+i))$('e-'+i).textContent='';if(['objekt','tunnid','markus'].includes(i)){vorm[i]=e.target.value;puudutatud=true;if(i==='objekt'){muuO=true;joonistaObjektid()}}});
$('objektid').onclick=e=>{const b=e.target.closest('[data-o]');if(!b){if(e.target.dataset.muu){muuO=true;vorm.objekt=$('objekt').value='';joonistaObjektid();$('objekt').focus()}return}muuO=false;vorm.objekt=$('objekt').value=b.dataset.o;puudutatud=true;$('e-objekt').textContent='';joonistaObjektid()};
function astu(d){const h=loeTunnid($('tunnid').value);vorm.tunnid=$('tunnid').value=arv(Number.isNaN(h)?8:Math.min(24,Math.max(.5,h+d)));puudutatud=true;$('e-tunnid').textContent=''}
$('maha').onclick=()=>astu(-.5);$('juurde').onclick=()=>astu(.5);
$('teine').onclick=()=>{vormLahti=true;uusVorm(vorm.paev);vorm.objekt='';muuO=true;puudutatud=true;puhastaVead();$('teade').textContent='';joonistaVorm();$('objekt').focus()};
$('vorm').addEventListener('submit',e=>{e.preventDefault();
  const s=t(),vead=[],vig=(f,k,fook=f)=>{$('e-'+f).textContent=k?s[k]:'';if(k)vead.push(fook)};
  const p=$('paev').value,too=vorm.liik==='too',o=puhas(vorm.objekt),h=loeTunnid(vorm.tunnid),samal=elus().filter(k=>k.p===p&&k.id!==muudan&&k.liik==='too');
  vig('paev',!p||p>tana()?'v_paev':lukus(p.slice(0,7))||(seis()?.tunnid||[]).some(k=>k.id===muudan&&k.kinni)?'v_lukus':'');
  vig('objekt',!too?'':!o?'v_objekt':samal.some(k=>k.o.toLowerCase()===o.toLowerCase())?'v_topelt':'');
  vig('tunnid',!too?'':Number.isNaN(h)?'v_tunnid':samal.reduce((z,k)=>z+k.h,h)>24?'v_palju':'');
  vig('louna',too&&!vorm.louna?'v_louna':'','louna-sees');vig('pohjus',!too&&!vorm.pohjus?'v_pohjus':'','pohjus-haige');
  if(vead.length){avaVorm();const x=$(vead[0]);x.focus({preventScroll:true});x.scrollIntoView({block:'center'});return}
  const uus={p,liik:vorm.liik,m:puhas(vorm.markus),...(too?{o,h,l:vorm.louna}:{r:vorm.pohjus})};
  const id=muudan||uusId();vormLahti=false;
  S.ootel[id]=uus;hoia();avaKirje({...uus,id});kuu=p.slice(0,7);joonistaVorm();joonistaPuudu();joonistaKuu();$('teade').textContent=s.korras;naitaHaige(uus.r==='haige'&&p>=eile()?id:'');sync()});
const uusId=()=>Date.now().toString(36)+'-'+[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');
function liigu(d){const [a,k]=kuu.split('-').map(Number);kuu=iso(new Date(a,k-1+d,1)).slice(0,7);kustutan=null;joonistaKuu()}
$('eelmine').onclick=()=>liigu(-1);$('jargmine').onclick=()=>liigu(1);
$('kalender').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.disabled)return;vormLahti=false;valiPaev(b.dataset.p);keri('lisa')};
$('loend').onclick=e=>{const d=e.target.dataset;
  if(d.muuda){vormLahti=true;avaKirje(elus().find(k=>k.id===d.muuda));puhastaVead();$('teade').textContent='';joonistaVorm();joonistaKuu();keri('lisa')}
  else if(d.kustuta){kustutan=d.kustuta;joonistaKuu()}
  else if(d.jata){kustutan=null;joonistaKuu()}
  else if(d.kindel){const k=elus().find(x=>x.id===d.kindel);S.ootel[k.id]={p:k.p,kustuta:true};kustutan=null;if(muudan===k.id)uusVorm(vorm.paev);hoia();joonistaVorm();joonistaPuudu();joonistaKuu();$('teade').textContent=t().kustutatud;sync()}};

// Haige mehe juhis. Tagasituleku kuupäev läheb selle päeva märkusesse, nii töötab see ka levita.
let haigeId='';
function naitaHaige(id){haigeId=id;$('haige').hidden=!id;$('e-haige').textContent=$('haige-ok').textContent='';if(id){$('haige-kp').min=pluss(tana(),1);$('haige-kp').value='';$('haige-vorm').hidden=false}}
$('haige-vorm').addEventListener('submit',e=>{e.preventDefault();const k=elus().find(x=>x.id===haigeId),p=$('haige-kp').value;
  if(!p||p<=tana()){$('e-haige').textContent=t().haigeV;return}if(!k)return;
  S.ootel[k.id]={p:k.p,liik:'puudu',r:k.r,m:puhas(`tagasi ${kp(p)} ${(k.m||'').replace(/tagasi \d\d\.\d\d\.\d{4}/,'')}`).slice(0,140)};
  hoia();vorm.markus=S.ootel[k.id].m;joonistaKuu();$('e-haige').textContent='';$('haige-vorm').hidden=true;$('haige-ok').textContent=t().haigeOk;sync()});

/* ---- õnnetus või oht ---- */
let ohtKord='';
$('oht-riba').onclick=()=>{ohtKord=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');$('oht-vorm').reset();$('oht-vorm').hidden=false;$('oht-ok').textContent=$('e-oht').textContent='';
  const p=tana(),a=paketiObjekt(p)||elus().filter(k=>k.liik==='too').at(-1)?.o||'';$('oht-koht').hidden=!a;$('oht-aadress').textContent=a;$('oht').showModal();$('oht-riba').hidden=true};
$('oht').addEventListener('close',()=>joonista(true));$('oht-sulge').onclick=()=>$('oht').close();
$('oht-vorm').addEventListener('submit',async e=>{e.preventDefault();const b=$('oht-saada'),liik=document.querySelector('[name=oht-liik]:checked')?.value;
  $('e-oht').textContent=liik?'':t().ohtVali;if(!liik)return;b.disabled=true;
  try{await RGK.kysi({a:'oht',v:S.v,kord:ohtKord,liik,tekst:$('oht-tekst').value,objekt:$('oht-aadress').textContent});$('oht-vorm').hidden=true;$('oht-ok').textContent=t().ohtOk}
  catch{$('e-oht').textContent=t().ohtV}
  b.disabled=false});

/* ---- tööle asumine ---- */
let andmedLahti=false,juhLahti=false;
const samm=(n,tehtud,h,sisu)=>`<div class="samm-kirje${tehtud?' ok':''}"><i>${tehtud?'✓':n}</i><div><h3>${h}</h3>${sisu}</div></div>`;
const vali=(i,x,read)=>`<fieldset><legend>${x}</legend><div class="chips">${read.map(([k,n])=>`<label><input type="radio" name="${i}" value="${k}"><span>${n}</span></label>`).join('')}</div></fieldset>`;
const vli=(i,x,l='')=>`<div class="f"><label class="lab" for="${i}">${x}</label><input id="${i}" type="text" autocomplete="off" ${l}></div>`;
function joonistaPakett(k){
  const s=t(),i=k.info,rida=(a,b)=>b?`<dt>${a}</dt><dd>${esc(b)}</dd>`:'';
  const ametN={ru:AMET_RU,en:AMET_EN}[keel]?.[k.amet]||k.amet;
  const vanad=[...$('sammud').querySelectorAll('input')];
  $('sammud').innerHTML=samm(1,k.andmed,s.s1,(k.andmed?`<p>${s.tehtudKp} ${kp(k.andmed)}</p>`:`<p>${s.s1p}</p>`)+(k.andmed&&!andmedLahti?(k.leping?'':`<button type="button" class="link" id="ava-andmed">${s.muudaAndmeid}</button>`):
    `<form id="andmed" novalidate style="margin-top:14px">${vli('a-nimi',s.a_nimi,`value="${esc(seis().nimi)}" maxlength="80"`)}${vli('a-ik',s.a_ik,'inputmode="decimal" maxlength="14"')}${vli('a-elu',s.a_elu,'maxlength="160"')}${vli('a-konto',s.a_konto,'maxlength="42" autocapitalize="characters"')}${vli('a-epost',s.a_epost,'inputmode="email" maxlength="120"')}${vali('luba',s.a_luba,[['ei',s.l_ei],['elamisluba',s.l_luba],['viisa',s.l_viisa]])}${vali('kaart',s.a_kaart,[['jah',s.jah],['ei',s.ei]])}${vli('a-riided',s.a_riided,'maxlength="60"')}${vali('maks',s.a_maks,[['jah',s.jah],['ei',s.ei]])}<p class="vaike">${s.lubaP}</p><p class="err" id="e-andmed" role="alert"></p><button class="btn pea" type="submit">${s.saadaAndmed}</button></form>`))
  +samm(2,k.leping,s.s2,`<p>${k.leping?s.s2t+' '+kp(k.leping):s.s2o}</p>`)
  +samm(3,k.kaart,s.s3,`<p>${k.kaart?s.s3t:s.s3o}</p>`)
  +samm(4,k.loetud,s.s4,k.loetud?`<p>${s.s4t} ${kp(k.loetud)}</p><details><summary>${s.loe}</summary><ol>${s.juhised.map(x=>`<li>${x}</li>`).join('')}</ol></details>`:`<ol>${s.juhised.map(x=>`<li>${x}</li>`).join('')}</ol><button type="button" class="btn pea" id="loetud">${s.s4n}</button><p class="err" id="e-loetud" role="alert"></p>`)
  +samm(5,i,s.s5,`<dl>${rida(s.algus,(k.algus?kp(k.algus):'')+(i?.kell?` ${s.kell} ${i.kell}`:''))}${rida(s.ametS,ametN)}${i?rida(s.aadress,i.aadress)+rida(s.klient,i.klient)+rida(s.koht,i.koht)+rida(s.kontakt,i.kontakt):''}</dl><p>${i?s.kaasa+(k.rent?' '+s.rent:''):s.s5o}</p>`)
  +samm(6,k.juhend,s.s6,k.juhend?`<p>${kp(k.juhend)}, ${esc(k.juhendas)}</p>`:`<p>${s.s6o}</p>${i?juhLahti?`<form id="juh" novalidate style="margin-top:14px">${vli('j-kes',s.s6kes,'maxlength="80"')}<div class="f"><label class="lab" for="j-kp">${s.s6kp}</label><input id="j-kp" type="date" max="${tana()}" value="${tana()}"></div><p class="err" id="e-juh" role="alert"></p><button class="btn pea" type="submit">${s.s6n}</button></form>`:`<button type="button" class="btn" id="ava-juh">${s.s6n}</button>`:''}`);
  for(const e of vanad){const r=e.type==='radio',u=r?$('sammud').querySelector(`input[name="${e.name}"][value="${e.value}"]`):$(e.id);if(u)r?u.checked=e.checked:u.value=e.value}
}
async function teeSamm(p,veakoht,nupp){nupp.disabled=true;$(veakoht).textContent='';
  try{const {ok,...v}=await RGK.kysi({...p,v:S.v});S.seis=v;hoia();return true}
  catch(x){$(veakoht).textContent=t()[x.vastus&&{puudu:veakoht==='e-juh'?'s6v':'v_puudu',isikukood:'v_isikukood',konto:'v_konto'}[x.message]||'v_vork'];nupp.disabled=false;return false}}
$('sammud').addEventListener('click',async e=>{const i=e.target.id;
  if(i==='ava-andmed'){andmedLahti=true;joonistaPakett(seis().pakett)}
  else if(i==='ava-juh'){juhLahti=true;joonistaPakett(seis().pakett);$('j-kes').focus()}
  else if(i==='loetud'&&await teeSamm({a:'loetud'},'e-loetud',e.target))joonista()});
$('sammud').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,b=f.querySelector('[type=submit]'),v=i=>$(i).value;
  if(f.id==='juh'){if(await teeSamm({a:'juhendamine',kes:v('j-kes'),p:v('j-kp')},'e-juh',b)){juhLahti=false;joonista()}return}
  const r=n=>f.querySelector(`[name=${n}]:checked`)?.value||'';
  if(!v('a-nimi').trim()||!v('a-elu').trim()||!r('luba')||!r('kaart')||!r('maks')){$('e-andmed').textContent=t().v_puudu;return}
  if(await teeSamm({a:'andmed',andmed:{nimi:v('a-nimi'),isikukood:v('a-ik'),elukoht:v('a-elu'),konto:v('a-konto'),epost:v('a-epost'),luba:r('luba'),kaart:r('kaart'),riided:v('a-riided'),maksuvaba:r('maks')}},'e-andmed',b)){andmedLahti=false;joonista()}});

/* ---- tööpakkumised ---- */
// Näha ainult mehel, kelle juures Raigo on need sisse lülitanud.
let ampsViga={};
function joonistaAmpsud(x){const s=t(),A=x?.ampsud;$('ampsud').hidden=!A;
  if('caches' in window&&!ajutine&&x)caches.open('rgk-keel').then(c=>A?c.put('ampsud',new Response('1')):c.delete('ampsud')).catch(()=>{});
  if(!A)return;
  $('ampsud-read').innerHTML=A.map(a=>{const amet={ru:AMET_RU,en:AMET_EN}[keel]?.[a.amet]||a.amet,k=esc(a.kood),n=(v,m,pea)=>`<button type="button" class="${pea?'btn pea':'link'}" data-amps="${k}" data-vastus="${v}">${m}</button>`;
    return `<div class="kirje amps" style="display:block">${a.naidis?`<p class="a">${s.naidis}</p>`:''}<p class="y"><span>${esc(amet)}</span><span>${esc(a.tasu)} ${s.bruto}</span></p>
<p>${kp(a.algus)}${a.lopp&&a.lopp!==a.algus?' – '+kp(a.lopp):''}${a.kell?`, ${s.kell} ${esc(a.kell)}`:''}</p><p>${esc(a.seis==='valitud'&&a.aadress?a.aadress:a.piirkond)}${a.klient?', '+esc(a.klient):''}</p><p class="a">${s.vaja(a.mitu)}</p>
${a.seis?`<p class="${a.seis==='valitud'?'ok':'a'}"><b>${s['as_'+a.seis]}</b></p>`:''}<p class="err" role="alert">${esc(ampsViga[a.kood]?s[ampsViga[a.kood]]:'')}</p>
${a.seis===''?n('soovin',s.votan,1)+n('eisaa',s.eisaa):a.seis==='soovin'?n('eisaa',s.eisaaS):a.seis==='eisaa'?n('soovin',s.votan):''}</div>`}).join('')||`<p class="a">${s.ampsTyhi}</p>`}
$('ampsud-read').onclick=async e=>{const b=e.target.closest('[data-amps]');if(!b)return;const k=b.dataset.amps;$('ampsud-read').querySelectorAll('button').forEach(x=>x.disabled=true);delete ampsViga[k];
  try{const {ok,...v}=await RGK.kysi({a:'ampsVastus',v:S.v,kood:k,vastus:b.dataset.vastus});S.seis=v;hoia()}
  catch(x){ampsViga[k]=x.vastus&&{amps:'ampsLabi',valitud:'ampsValitud'}[x.message]||'v_vork'}
  joonista(true);if(ampsViga[k]&&ampsViga[k]!=='v_vork')sync()};

/* ---- meeldetuletus ---- */
// Nupp on näha alles siis, kui teavitused on andmepoolel sisse lülitatud.
// Kui äpp eemaldati ja paigaldati uuesti, on server arvamusel, et teavitus on sees, aga telefonis seda enam ei ole.
let siinOlemas=true;
(async()=>{if(!('serviceWorker' in navigator&&'PushManager' in window))return;try{const r=await navigator.serviceWorker.ready;siinOlemas=!!(await r.pushManager.getSubscription())&&Notification.permission==='granted';if(seis())joonistaMeele(seis())}catch{}})();
const meelSees=x=>x.teavitus&&siinOlemas;
function joonistaMeele(x){const s=t(),saab=!ajutine&&viga!=='voti'&&x?.roll==='tootaja'&&x.push&&'PushManager' in window&&'serviceWorker' in navigator;
  $('meele').hidden=!saab;if(!saab)return;$('meele-tekst').textContent=meelSees(x)?s.meeleOn:s.meeleP;$('meele-nupp').textContent=meelSees(x)?s.meeleV:s.meeleN;$('meele-nupp').className=meelSees(x)?'link':'btn'}
$('meele-nupp').onclick=async()=>{const b=$('meele-nupp'),x=seis();b.disabled=true;$('e-meele').textContent='';
  try{const r=await navigator.serviceWorker.ready;let aadress='';
    if(meelSees(x))await (await r.pushManager.getSubscription())?.unsubscribe();
    else{if(await Notification.requestPermission()!=='granted')throw 0;
      const voti=Uint8Array.from(atob(x.push.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
      aadress=(await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:voti})).endpoint;
      await (await caches.open('rgk-keel')).put('keel',new Response(keel))}
    const {ok,...v}=await RGK.kysi({a:'teavitus',v:S.v,aadress});S.seis=v;siinOlemas=!!aadress;hoia();joonista(true)}
  catch{$('e-meele').textContent=t().meeleViga}
  b.disabled=false};

/* ---- üldine ---- */
function vaheta(k){if(k===keel)return;keel=k;if(seis()?.teavitus)caches.open('rgk-keel').then(c=>c.put('keel',new Response(k))).catch(()=>{});hoia();$('teade').textContent='';joonista();if(S.v&&seis())RGK.kysi({a:'keel',v:S.v,keel}).catch(()=>{})}
$('k-et').onclick=()=>vaheta('et');$('k-ru').onclick=()=>vaheta('ru');$('k-en').onclick=()=>vaheta('en');
for(const v of ['tunnid','pakett'])$('v-'+v).onclick=()=>{vaade=v;joonista();scrollTo(0,0)};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();paigaldus=e;$('paigalda').hidden=!S.v});
addEventListener('appinstalled',()=>{paigaldus=null;$('paigalda').hidden=true});
$('paigalda-nupp').onclick=async()=>{const p=paigaldus;paigaldus=null;$('paigalda').hidden=true;await p?.prompt()};
addEventListener('online',()=>sync());
// Teine kaart samas telefonis võis vahepeal midagi salvestada.
function loeUuesti(){const n=RGK.loe(),v=S.v;if(ajutine||!n.v)return;S={ootel:{},...n};if(S.v!==v)location.reload();else joonista(true)}
addEventListener('storage',e=>{if(e.key==='rgk')loeUuesti()});
$('kleebi-vorm').addEventListener('submit',e=>{e.preventDefault();const x=$('kleebi-link').value.match(/#m=([0-9a-f]{40})(?![0-9a-f])/);if(!x){$('e-kleebi').textContent=t().kleebiV;return}vahetaMees(x[1],keel);viga='';kysitud=false;vaade='';vorm=null;hoia();joonista();sync()});
addEventListener('hashchange',()=>{if(/^#[me]=/.test(location.hash))location.reload()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;loeUuesti();const n=tana();if(n!==avatud){avatud=n;if(vorm&&!puudutatud){vormLahti=false;const p=algPaev();kuu=p.slice(0,7);valiPaev(p)}}sync()});
hoia();joonista();sync();
}
