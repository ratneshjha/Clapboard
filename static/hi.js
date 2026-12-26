/* Clapboard: Hindi screens (हिन्दी). Loaded by index.html. Switch with the button at the top right.
   It translates the text on the screen as it appears. Anything not listed here simply stays in English. */
(function(){
const HI={
"Story":"कहानी","Storyboard":"स्टोरीबोर्ड","Music":"संगीत","Setup":"सेटअप",
"+ New film":"+ नई फ़िल्म","Writer":"लेखक","Writer no API key":"लेखक: API key नहीं है","ComfyUI offline":"ComfyUI बंद है",
"Your story":"आपकी कहानी","the writer follows it, splits it into beats and writes the dialogue":"लेखक इसे पढ़कर दृश्यों (बीट्स) में बाँटता है और संवाद लिखता है",
"write your story here":"अपनी कहानी यहाँ लिखें","Film name":"फ़िल्म का नाम",
"Story (as short or detailed as you like; any dialogue you write is kept)":"कहानी (छोटी या विस्तार से, जैसी चाहें; आपके लिखे संवाद जस के तस रखे जाते हैं)",
"Let the writer decide the length (best for the story)":"लंबाई लेखक को तय करने दें (कहानी के लिए सबसे अच्छा)",
"Length:":"लंबाई:","min → about":"मिनट → लगभग","scenes":"दृश्य","Narrative mode:":"कथा मोड:",
"the writer decides how many scenes the story needs":"कहानी को कितने दृश्य चाहिए, यह लेखक तय करता है",
"Seconds per video clip":"हर वीडियो क्लिप के सेकंड","Dialogue language":"संवाद की भाषा","Visual style":"दृश्य शैली",
"(leave empty and the writer chooses what suits the story)":"(खाली छोड़ें तो लेखक कहानी के अनुसार चुनेगा)",
"Extra notes (optional)":"अतिरिक्त नोट्स (वैकल्पिक)","✨ Break into beats & write scripts":"✨ दृश्यों में बाँटें और स्क्रिप्ट लिखें",
"Uses the Writer chosen at the top. Plans the beats first, then writes the scenes a few at a time.":"ऊपर चुना गया लेखक इस्तेमाल होता है। पहले दृश्य बाँटता है, फिर कुछ-कुछ दृश्य करके लिखता है।",
"Headshot & scene references":"चेहरे की तस्वीरें और दृश्य संदर्भ",
"add every character (one photo per age) and place, then click which ones go into each scene":"हर किरदार (हर उम्र की एक फ़ोटो) और जगह जोड़ें, फिर हर दृश्य के लिए चुनें कि कौन-कौन उसमें है",
"none yet. Add your characters and places":"अभी कुछ नहीं। अपने किरदार और जगहें जोड़ें","Nothing added yet.":"अभी कुछ जोड़ा नहीं गया।",
"Name (same spelling as your story)":"नाम (कहानी जैसी ही वर्तनी)","Type":"प्रकार","Person":"व्यक्ति","Group photo (several people)":"समूह फ़ोटो (कई लोग)","Place":"जगह",
"People in the group photo, left to right":"समूह फ़ोटो में लोग, बाएँ से दाएँ","Age in photo":"फ़ोटो में उम्र",
"child":"बच्चा","teen":"किशोर","young adult":"युवा","adult":"वयस्क","older":"बुज़ुर्ग","Female / male":"महिला / पुरुष","female":"महिला","male":"पुरुष","Image":"तस्वीर","Add":"जोड़ें",
"For a childhood photo, use the same name again and choose age “child”.":"बचपन की फ़ोटो के लिए वही नाम दोबारा लिखें और उम्र “बच्चा” चुनें।",
"Group photo:":"समूह फ़ोटो:","one picture with several people. List them left to right; scenes where all of them appear then use only that one picture.":"कई लोगों वाली एक तस्वीर। उन्हें बाएँ से दाएँ लिखें; जिन दृश्यों में सब साथ हैं वहाँ सिर्फ़ यही तस्वीर इस्तेमाल होगी।",
"Costumes":"पोशाकें","what each character wears, decided once and copied word for word into every scene":"हर किरदार क्या पहनता है, एक बार तय होता है और हर दृश्य में शब्दशः दोहराया जाता है",
"not decided yet":"अभी तय नहीं",
"One name per block, then one line per outfit (A, B, C). The writer picks the outfit letter for each scene, and changes it only when the story gives a reason. Edit freely: scenes are updated when you click away.":"हर ब्लॉक में एक नाम, फिर हर पोशाक की एक पंक्ति (A, B, C)। लेखक हर दृश्य के लिए पोशाक का अक्षर चुनता है और तभी बदलता है जब कहानी में कारण हो। खुलकर बदलें: बाहर क्लिक करते ही दृश्य अपडेट हो जाते हैं।",
"Let the writer plan the costumes when I plan the film. Untick to take the clothes from your photos only (add full-length outfit photos under each person).":"फ़िल्म की योजना बनाते समय लेखक पोशाकें तय करे। हटाएँ तो कपड़े सिर्फ़ आपकी फ़ोटो से लिए जाएँगे (हर व्यक्ति के नीचे पूरे कद की पोशाक फ़ोटो जोड़ें)।",
"👗 Let the writer decide the costumes":"👗 पोशाकें लेखक तय करे",
"Sets and staging":"सेट और स्टेजिंग","the room never changes, people stay on their side of the frame, shots are varied":"कमरा कभी नहीं बदलता, लोग फ़्रेम में अपनी तरफ़ रहते हैं, शॉट अलग-अलग होते हैं","not planned yet":"अभी योजना नहीं बनी",
"🎬 Plan positions and shots":"🎬 जगहों और शॉट की योजना बनाएँ","Needs the storyboard first. Afterwards press “Rewrite image prompts”.":"पहले स्टोरीबोर्ड चाहिए। उसके बाद “इमेज प्रॉम्प्ट दोबारा लिखें” दबाएँ।",
"Director pass: after the scenes are written, the writer reads them again and chooses the camera for each shot (size, angle, type, move, length). Shots you set by hand are never changed.":"डायरेक्टर पास: दृश्य लिखे जाने के बाद लेखक उन्हें फिर पढ़कर हर शॉट का कैमरा चुनता है (साइज़, एंगल, प्रकार, मूव, लंबाई)। आपके हाथ से तय किए शॉट कभी नहीं बदलते।",
"No jobs running. Image and video renders queue here and run one at a time.":"कोई काम नहीं चल रहा। तस्वीरों और वीडियो के काम यहाँ कतार में लगते हैं और एक-एक करके चलते हैं।",
"No scene quota. The writer adds a scene only when the story shifts (a feeling, a change of power or a reveal) and splits any speech longer than about 10 seconds into more scenes. “Seconds per video clip” is only how long each clip renders.":"दृश्यों की कोई तय संख्या नहीं। लेखक नया दृश्य तभी जोड़ता है जब कहानी बदले (भावना, सत्ता का पलटना या कोई राज़ खुलना), और लगभग 10 सेकंड से लंबे संवाद को और दृश्यों में बाँट देता है। “हर वीडियो क्लिप के सेकंड” सिर्फ़ यह है कि हर क्लिप कितनी लंबी रेंडर होती है।",
"One line per place: where the door, window and furniture are, seen from the main camera. The writer decides this once for each place and every scene copies it. Edit freely. Then each scene gets who stands where (left, centre, right), who faces which way, and a shot size and angle that vary, so the shots cut together.":"हर जगह के लिए एक पंक्ति: मुख्य कैमरे से देखने पर दरवाज़ा, खिड़की और फ़र्नीचर कहाँ हैं। लेखक यह हर जगह के लिए एक बार तय करता है और हर दृश्य इसे दोहराता है। खुलकर बदलें। फिर हर दृश्य में तय होता है कि कौन कहाँ खड़ा है (बाएँ, बीच, दाएँ), कौन किस ओर देख रहा है, और शॉट का साइज़ व एंगल बदलते रहते हैं ताकि शॉट आपस में जुड़ें।",
"Make one picture for each place, then add it here. Name matching is automatic, so you do not need to tick it scene by scene.":"हर जगह के लिए एक तस्वीर बनाएँ, फिर उसे यहाँ जोड़ें। नाम अपने-आप मिलाए जाते हैं, इसलिए दृश्य-दर-दृश्य चुनने की ज़रूरत नहीं।",
"Copy image prompt":"इमेज प्रॉम्प्ट कॉपी करें","Replace photo":"फ़ोटो बदलें","+ Add photo":"+ फ़ोटो जोड़ें","Image prompt copied.":"इमेज प्रॉम्प्ट कॉपी हो गया।",
"Pronunciation":"उच्चारण","how the video model should spell hard words, without changing your script or subtitles":"कठिन शब्दों को वीडियो मॉडल को किस वर्तनी में भेजें, आपकी स्क्रिप्ट और सबटाइटल बदले बिना",
"🔎 Find words that may be misread":"🔎 ऐसे शब्द खोजें जो ग़लत पढ़े जा सकते हैं",
"Performance":"अभिनय (भाव)","How the face and body change during the clip, in order. Each box covers an equal part of the clip (for example 0–5 s, 5–10 s, 10–15 s). Fill one box, two or all three. The action below stays as the setup.":"क्लिप के दौरान चेहरा और शरीर कैसे बदलता है, क्रम से। हर बॉक्स क्लिप का बराबर हिस्सा है (जैसे 0–5, 5–10, 10–15 सेकंड)। एक, दो या तीनों बॉक्स भरें। नीचे की क्रिया शुरुआती स्थिति बनी रहती है।",
"Start from an example":"किसी उदाहरण से शुरू करें","(choose to fill the boxes)":"(चुनें तो बॉक्स भर जाएँगे)","First part":"पहला हिस्सा","Middle part":"बीच का हिस्सा","Last part":"आख़िरी हिस्सा","Clear":"साफ़ करें",
"Happy, then sad, then crying":"खुश, फिर उदास, फिर रोना","Calm, then angry":"शांत, फिर ग़ुस्सा","Nervous, then relieved":"घबराहट, फिर राहत","Hands busy while talking (kitchen)":"बोलते समय हाथ काम में (रसोई)","Quiet grief, no tears":"चुपचाप ग़म, बिना आँसू",
"What MiniMax receives, picture by picture. The numbers match <Picture n> in the prompt.":"MiniMax को क्या मिलता है, तस्वीर दर तस्वीर। नंबर प्रॉम्प्ट के <Picture n> से मेल खाते हैं।",
"Tick the ones to change, then press Add. Very common words are shown last and are usually fine.":"जिन्हें बदलना है उन पर निशान लगाएँ, फिर जोड़ें दबाएँ। बहुत आम शब्द आख़िर में दिखते हैं और आमतौर पर ठीक रहते हैं।","Add the ticked words":"निशान लगे शब्द जोड़ें","No risky spellings found in the dialogue.":"संवाद में कोई जोखिम वाली वर्तनी नहीं मिली।",
"Pronunciation saved. It applies to the next video prompt.":"उच्चारण सहेजा गया। यह अगले वीडियो प्रॉम्प्ट पर लागू होगा।",
"Story bible":"कहानी की बाइबिल","what the whole film is about, so every scene stays consistent with it":"पूरी फ़िल्म किस बारे में है, ताकि हर दृश्य उससे मेल खाए",
"The writer reads this before it writes every scene, together with what has already happened. Edit it freely: if the writer misunderstood the story, correct it here and write the scenes again. Scripts that are already written are not changed.":"लेखक हर दृश्य लिखने से पहले इसे पढ़ता है, साथ ही जो पहले हो चुका है वह भी। इसे खुलकर बदलें: अगर लेखक ने कहानी ग़लत समझी हो तो यहाँ सुधारें और दृश्य दोबारा लिखवाएँ। पहले लिखी स्क्रिप्ट नहीं बदलती।",
"🧠 Plan how the scenes connect":"🧠 योजना बनाएँ कि दृश्य आपस में कैसे जुड़ते हैं","🧠 Plan how the scenes connect again":"🧠 दृश्यों के जुड़ाव की योजना दोबारा बनाएँ",
"How this scene connects":"यह दृश्य कैसे जुड़ता है","What carries over from the scene before":"पिछले दृश्य से क्या आगे आता है","What changes by the end of this scene":"इस दृश्य के अंत तक क्या बदलता है","What this scene sets up for later":"यह दृश्य आगे के लिए क्या तैयार करता है",
"The writer reads these when it writes this scene's script. Press “Plan how the scenes connect” in Tools to fill them for every scene, or write your own.":"इस दृश्य की स्क्रिप्ट लिखते समय लेखक इन्हें पढ़ता है। हर दृश्य के लिए भरने हेतु औज़ार में “योजना बनाएँ कि दृश्य कैसे जुड़ते हैं” दबाएँ, या खुद लिखें।",
"not planned":"योजना नहीं बनी",
"👥 Match characters to photos again":"👥 किरदारों को फ़ोटो से दोबारा मिलाएँ","Film":"फ़िल्म",
"+ Scene":"+ दृश्य","Tools ▾":"औज़ार ▾","Plan the film":"फ़िल्म की योजना","Run these once the scenes are written.":"दृश्य लिखे जाने के बाद इन्हें एक बार चलाएँ।",
"🎥 Director pass: choose the camera for each scene":"🎥 डायरेक्टर पास: हर दृश्य का कैमरा चुनें","🔎 Check continuity":"🔎 निरंतरता जाँचें",
"Fix the writing":"लेखन सुधारें","When scenes are missing text or the prompts need redoing.":"जब दृश्यों में टेक्स्ट कम हो या प्रॉम्प्ट दोबारा बनाने हों।",
"✂ Split long dialogue into more scenes":"✂ लंबे संवाद को और दृश्यों में बाँटें","Make stills":"स्टिल बनाएँ","Pictures to approve before the clips are rendered.":"क्लिप बनने से पहले मंज़ूर करने वाली तस्वीरें।",
"▶ Make the next still (one at a time, you approve each)":"▶ अगला स्टिल बनाएँ (एक-एक करके, हर एक आप मंज़ूर करें)","🖼 Make stills for scenes without one":"🖼 बिना स्टिल वाले दृश्यों के स्टिल बनाएँ",
"Film settings":"फ़िल्म सेटिंग","How each clip starts and ends, fades and music.":"हर क्लिप कैसे शुरू और ख़त्म हो, फ़ेड और संगीत।","⚙ Start and end of clips, fades, music…":"⚙ क्लिप की शुरुआत और अंत, फ़ेड, संगीत…",
"More":"और","Save storyboard files to a folder":"स्टोरीबोर्ड फ़ाइलें फ़ोल्डर में सहेजें","💬 Make subtitles (.srt)":"💬 सबटाइटल बनाएँ (.srt)",
"Finish ▾":"पूरा करें ▾","When the scenes are ready.":"जब दृश्य तैयार हों।","✓ Approve all":"✓ सब मंज़ूर करें","🎞 Join film":"🎞 फ़िल्म जोड़ें","⬇ Export for editor":"⬇ एडिटर के लिए निर्यात करें",
"⚡ Draft remaining":"⚡ बाकी का ड्राफ़्ट","🎬 Render remaining (final)":"🎬 बाकी रेंडर करें (फ़ाइनल)",
"no script yet":"अभी स्क्रिप्ट नहीं","New scene":"नया दृश्य","not rendered yet":"अभी रेंडर नहीं हुआ",
"A second look: the writer reads each written scene and its neighbours and picks size, angle, type, camera move and length. Shots you set by hand are left alone.":"दूसरी नज़र: लेखक हर दृश्य और उसके आसपास के दृश्य पढ़कर साइज़, एंगल, प्रकार, कैमरा मूव और लंबाई चुनता है। आपके हाथ से तय शॉट छोड़ दिए जाते हैं।",
"A script supervisor read: finds clothes, props, light, time and screen-side jumps between shots, with a fix for each.":"स्क्रिप्ट सुपरवाइज़र की जाँच: शॉट के बीच कपड़ों, सामान, रोशनी, समय और स्क्रीन की दिशा की गड़बड़ियाँ ढूँढता है, हर एक का हल बताता है।",
"Rewrites only the image prompts, in the style of the image model chosen in Setup.":"सिर्फ़ इमेज प्रॉम्प्ट दोबारा लिखता है, सेटअप में चुने इमेज मॉडल की शैली में।",
"Writes an .srt timed from your clips, optionally translated, and adds it to the joined film.":"आपकी क्लिप के समय के हिसाब से .srt बनाता है, चाहें तो अनुवाद भी, और जुड़ी हुई फ़िल्म में जोड़ देता है।",
"Small, quick clips to check the story, timing and staging. Cheap to throw away.":"कहानी, समय और स्टेजिंग जाँचने के लिए छोटी, तेज़ क्लिप। फेंकने में सस्ती।",
"no shot planned yet":"अभी शॉट की योजना नहीं","↻ Rewrite":"↻ दोबारा लिखें","+ Shot after":"+ इसके बाद शॉट","Delete":"हटाएँ",
"◨ Medium":"◨ मध्यम","◧ Wide":"◧ चौड़ा","▶ Open":"▶ खोलें",
"No clip yet":"अभी क्लिप नहीं","Still":"स्टिल","Make still":"स्टिल बनाएँ","×4 takes":"×4 टेक","⬆ My own image":"⬆ मेरी अपनी तस्वीर",
"⚡ Draft clip":"⚡ ड्राफ़्ट क्लिप","🎬 Final clip (MiniMax)":"🎬 फ़ाइनल क्लिप (MiniMax)",
"Characters & places in this clip. Click to select":"इस क्लिप के किरदार और जगहें। चुनने के लिए क्लिक करें","Add references on the Story tab.":"कहानी टैब में संदर्भ जोड़ें।",
"Open the scene and click the characters (or place) that should be in it.":"दृश्य खोलें और उसमें जो किरदार (या जगह) होने चाहिए उन पर क्लिक करें।",
"Script":"स्क्रिप्ट","Dialogue. One line each: Name (acting note): words":"संवाद। हर पंक्ति में एक: नाम (अभिनय निर्देश): संवाद",
"Approved: ready to render":"मंज़ूर: रेंडर के लिए तैयार","★ Key scene (test it early)":"★ मुख्य दृश्य (इसे जल्दी जाँचें)","Title":"शीर्षक","What happens":"क्या होता है",
"Start of this clip":"इस क्लिप की शुरुआत","New shot (references only)":"नया शॉट (सिर्फ़ संदर्भ)","Match: fresh + guide":"मैच: नया + मार्गदर्शन","Continue from previous last frame":"पिछले आख़िरी फ़्रेम से जारी रखें",
"Location":"जगह (लोकेशन)","Clip length":"क्लिप की लंबाई","Default (10 s)":"डिफ़ॉल्ट (10 सेकंड)",
"Shot & staging":"शॉट और स्टेजिंग","Size":"साइज़","(not set)":"(तय नहीं)","establishing wide":"स्थापना वाइड","wide":"वाइड","medium":"मध्यम","medium close-up":"मध्यम क्लोज़-अप","close-up":"क्लोज़-अप","over-the-shoulder":"कंधे के ऊपर से","insert":"इन्सर्ट",
"Angle":"एंगल","eye level":"आँखों के स्तर पर","low angle":"नीचे से","high angle":"ऊपर से","overhead":"सिर के ऊपर से","dutch":"तिरछा","single":"अकेला","two-shot":"दो लोग","group":"समूह","point of view":"किरदार की नज़र से",
"Camera move":"कैमरा मूव","static":"स्थिर","push in":"आगे बढ़ना","pull out":"पीछे हटना","pan left":"बाएँ घुमाना","pan right":"दाएँ घुमाना","tilt up":"ऊपर झुकाना","tilt down":"नीचे झुकाना","tracking":"पीछा करना","handheld":"हाथ में","crane up":"क्रेन ऊपर","orbit":"चारों ओर",
"Camera (free text, added to the video prompt)":"कैमरा (खुला टेक्स्ट, वीडियो प्रॉम्प्ट में जुड़ता है)","Sound":"आवाज़","Action & look":"क्रिया और रूप","Action (English; use the cast names)":"क्रिया (अंग्रेज़ी में; किरदारों के नाम इस्तेमाल करें)","Wardrobe":"पोशाक",
"Scene card":"दृश्य कार्ड","Who is where":"कौन कहाँ है","What just happened":"अभी क्या हुआ","Emotion underneath":"भीतर की भावना","Key object / action":"मुख्य वस्तु / क्रिया",
"After editing the card, press “Rewrite this scene”.":"कार्ड बदलने के बाद “इस दृश्य को दोबारा लिखें” दबाएँ।",
"Prompts":"प्रॉम्प्ट","what the video and image models receive":"वीडियो और इमेज मॉडल को जो मिलता है","MiniMax prompt that will be sent":"MiniMax को भेजा जाने वाला प्रॉम्प्ट",
"Your own prompt instead (leave empty to use the one above)":"इसकी जगह अपना प्रॉम्प्ट (खाली छोड़ें तो ऊपर वाला इस्तेमाल होगा)","Still image / LTX":"स्टिल इमेज / LTX","Image prompt":"इमेज प्रॉम्प्ट","copy":"कॉपी",
"Exactly what the still image model receives (Qwen)":"स्टिल इमेज मॉडल (Qwen) को ठीक यही मिलता है","↻ Refresh":"↻ ताज़ा करें","LTX video prompt":"LTX वीडियो प्रॉम्प्ट",
"Still follows the previous scene’s still (untick when the place or time changes)":"स्टिल पिछले दृश्य के स्टिल जैसा रहे (जगह या समय बदले तो हटाएँ)",
"Ticked: the look matches the scene before, but colours can pile up and faces can drift. Unticked: made from your reference photos only. To switch it off for every scene, use Setup › Stills.":"चुना हुआ: रूप पिछले दृश्य से मिलता है, पर रंग चढ़ सकते हैं और चेहरे बदल सकते हैं। हटाया हुआ: सिर्फ़ आपकी संदर्भ फ़ोटो से बनता है। सभी दृश्यों के लिए बंद करने हेतु सेटअप › स्टिल देखें।",
"For a new shot, open the MiniMax clip on the selected still":"नए शॉट के लिए MiniMax क्लिप चुने हुए स्टिल से शुरू करें","Generate still":"स्टिल बनाएँ","⬆ Upload my own start image":"⬆ अपनी शुरुआती तस्वीर अपलोड करें",
"Redo stills from this scene onward":"इस दृश्य से आगे के स्टिल दोबारा बनाएँ","LTX video from still":"स्टिल से LTX वीडियो","Move earlier":"पहले ले जाएँ","Move later":"बाद में ले जाएँ",
"Write this scene's script again from its summary":"सार से इस दृश्य की स्क्रिप्ट दोबारा लिखें","A new shot right after this one, same place, people and positions":"इसके ठीक बाद नया शॉट, वही जगह, वही लोग और वही स्थिति",
"Change the panel size: medium, wide, or a thin strip so you can see the whole storyboard":"पैनल का आकार बदलें: मध्यम, चौड़ा, या पतली पट्टी ताकि पूरा स्टोरीबोर्ड दिखे","Close (Esc)":"बंद करें (Esc)",
"Small and quick. Use it to check the shot before spending a full render.":"छोटा और तेज़। पूरा रेंडर करने से पहले शॉट जाँचने के लिए।","The scenes people will remember. They count as risky, so they get tested first.":"जो दृश्य लोगों को याद रहेंगे। ये जोखिम वाले माने जाते हैं, इसलिए पहले जाँचे जाते हैं।",
"Music plan":"संगीत योजना","the writer reads your scenes and writes a prompt for each stretch of the film":"लेखक आपके दृश्य पढ़कर फ़िल्म के हर हिस्से के लिए प्रॉम्प्ट लिखता है","not written yet":"अभी लिखा नहीं गया","🎵 Write the music plan":"🎵 संगीत योजना लिखें",
"Paste each “Style prompt” into MiniMax Music’s prompt box and each “Structure” into its lyrics box. Generate one cue at a time, with no vocals.":"हर “Style prompt” को MiniMax Music के प्रॉम्प्ट बॉक्स में और हर “Structure” को उसके लिरिक्स बॉक्स में चिपकाएँ। एक-एक क्यू बनाएँ, बिना आवाज़ (वोकल) के।",
"breaks the story into beats and writes Hindi dialogue + prompts":"कहानी को दृश्यों में बाँटता है और हिन्दी संवाद व प्रॉम्प्ट लिखता है",
"Active writer":"चालू लेखक","Gemini (cloud, free tier)":"Gemini (क्लाउड, मुफ़्त स्तर)","Ollama (on your PC)":"Ollama (आपके पीसी पर)","Other OpenAI-compatible API (NVIDIA, llama.cpp, LM Studio...)":"अन्य OpenAI-संगत API (NVIDIA, llama.cpp, LM Studio...)",
"Gemini API key":"Gemini API key","Gemini model":"Gemini मॉडल","Thinking level":"सोचने का स्तर","low":"कम","high":"ज़्यादा","Ollama URL":"Ollama URL","Ollama model":"Ollama मॉडल","Temperature":"तापमान (Temperature)","Context size":"कॉन्टेक्स्ट साइज़",
"Other API URL":"अन्य API URL","Model":"मॉडल","API key":"API key","Using llama.cpp, LM Studio or another local server?":"llama.cpp, LM Studio या कोई और लोकल सर्वर इस्तेमाल कर रहे हैं?","Fill in llama.cpp":"llama.cpp भरें",
"(URL http://127.0.0.1:8080/v1, no key needed). The server sets its own context size when it starts (llama.cpp:":"(URL http://127.0.0.1:8080/v1, key की ज़रूरत नहीं)। सर्वर शुरू होते समय अपना कॉन्टेक्स्ट साइज़ खुद तय करता है (llama.cpp:",
"), so the Context size box above does not apply to it.":"), इसलिए ऊपर का कॉन्टेक्स्ट साइज़ बॉक्स उस पर लागू नहीं होता।",
"Second pass: check positions, replies and Hindi grammar (better, but roughly doubles writing time)":"दूसरी जाँच: स्थिति, जवाब और हिन्दी व्याकरण परखें (बेहतर नतीजा, पर लिखने में लगभग दोगुना समय)",
"Save settings":"सेटिंग सहेजें","Save & test writer":"सहेजें और लेखक जाँचें","Keys are stored only on this PC, in data/config.json. Don’t share that file.":"Keys सिर्फ़ इसी पीसी में, data/config.json में रखी जाती हैं। यह फ़ाइल किसी को न दें।",
"Cloud rendering":"क्लाउड रेंडरिंग","no strong PC needed: fal.ai makes the video, Ideogram makes the stills":"तेज़ पीसी की ज़रूरत नहीं: वीडियो fal.ai बनाता है, स्टिल Ideogram",
"Render video on fal.ai (MiniMax H3) instead of ComfyUI":"ComfyUI की जगह fal.ai (MiniMax H3) पर वीडियो रेंडर करें","Make stills with the Ideogram API instead of ComfyUI":"ComfyUI की जगह Ideogram API से स्टिल बनाएँ",
"fal.ai key":"fal.ai key","Ideogram key":"Ideogram key","Video model":"वीडियो मॉडल","Draft size":"ड्राफ़्ट का आकार","Final size":"फ़ाइनल का आकार","Shape":"आकृति (अनुपात)","Ideogram speed":"Ideogram गति",
"Spending cap, dollars (0 = none)":"ख़र्च की सीमा, डॉलर (0 = कोई सीमा नहीं)","Counted so far":"अब तक की गिनती","Reset":"रीसेट",
"A run stops when the next clip would pass the cap. The total is this app’s own count of what it sent, not your provider’s bill.":"अगली क्लिप सीमा पार करने वाली हो तो रन रुक जाता है। कुल रकम इस ऐप की अपनी गिनती है, आपके प्रोवाइडर का बिल नहीं।",
"MiniMax video":"MiniMax वीडियो","reference-to-video workflow":"reference-to-video वर्कफ़्लो","Using":"इस्तेमाल हो रहा है:","built-in pi-H3 workflow":"बिल्ट-इन pi-H3 वर्कफ़्लो",
"Upload a different workflow (API format)":"दूसरा वर्कफ़्लो अपलोड करें (API फ़ॉर्मैट)","Longest chain of clips that carry on from each other (0 = no limit)":"एक-दूसरे से जारी रहने वाली क्लिपों की सबसे लंबी कड़ी (0 = कोई सीमा नहीं)",
"Video width (0 = workflow’s own)":"वीडियो की चौड़ाई (0 = वर्कफ़्लो की अपनी)","Video height (0 = workflow’s own)":"वीडियो की ऊँचाई (0 = वर्कफ़्लो की अपनी)","Draft width":"ड्राफ़्ट की चौड़ाई","Draft height":"ड्राफ़्ट की ऊँचाई",
"ComfyUI & film settings":"ComfyUI और फ़िल्म सेटिंग","ComfyUI URL":"ComfyUI URL","Still width":"स्टिल की चौड़ाई","Still height":"स्टिल की ऊँचाई","Image model for the stills":"स्टिल के लिए इमेज मॉडल",
"Save & test connections":"सहेजें और कनेक्शन जाँचें","Optional workflows":"वैकल्पिक वर्कफ़्लो","only for the image model you picked, and LTX":"सिर्फ़ चुने हुए इमेज मॉडल और LTX के लिए",
"Image workflow (Qwen-Image 2.1)":"इमेज वर्कफ़्लो (Qwen-Image 2.1)","not loaded":"लोड नहीं है","Upload":"अपलोड","Upload the API-format JSON of the workflow you already use.":"जो वर्कफ़्लो आप पहले से इस्तेमाल करते हैं उसका API-फ़ॉर्मैट JSON अपलोड करें।",
"Image workflow (P-H3 image)":"इमेज वर्कफ़्लो (P-H3 इमेज)","Image workflow (Ideogram)":"इमेज वर्कफ़्लो (Ideogram)","Video workflow — LTX (image → video)":"वीडियो वर्कफ़्लो — LTX (इमेज → वीडियो)","paste your key":"अपनी key यहाँ चिपकाएँ",
"Film settings ":"फ़िल्म सेटिंग ",
"These apply to the whole film. Nothing changes until you press Save.":"ये पूरी फ़िल्म पर लागू होते हैं। सेव दबाने तक कुछ नहीं बदलता।","How each clip starts":"हर क्लिप कैसे शुरू हो",
"Start from references only":"सिर्फ़ संदर्भों से शुरू करें","Start from the approved still":"मंज़ूर स्टिल से शुरू करें","Match start":"मैच स्टार्ट",
"How each clip ends":"हर क्लिप कैसे ख़त्म हो","End on the next scene's approved still":"अगले दृश्य के मंज़ूर स्टिल पर ख़त्म करें","Joining the film":"फ़िल्म जोड़ना",
"Dip to black between clips (seconds, 0 = hard cuts)":"क्लिपों के बीच काला फ़ेड (सेकंड, 0 = सीधे कट)","Music:":"संगीत:","none":"कोई नहीं","Choose a file…":"फ़ाइल चुनें…","Change…":"बदलें…","Remove":"हटाएँ",
"Music volume (dB, -18 is quiet, 0 is full)":"संगीत की आवाज़ (dB, -18 धीमी, 0 पूरी)","Cancel":"रद्द करें","Save":"सहेजें",
"Every scene starts fresh from the character and place pictures. No previous last frame.":"हर दृश्य किरदार और जगह की तस्वीरों से नए सिरे से शुरू होता है। पिछला आख़िरी फ़्रेम नहीं।",
"Fresh and sharp from the references; the previous clip's last frame is only a guide for place, positions and clothes.":"संदर्भों से साफ़ और नया; पिछली क्लिप का आख़िरी फ़्रेम सिर्फ़ जगह, स्थिति और कपड़ों के लिए मार्गदर्शन है।"
};
const RX=[
[/^(\d) parts? set$/,(m)=>`${m[1]} हिस्से भरे`],[/^not set$/,()=>'तय नहीं'],
[/^Locations used$/,()=>'इस्तेमाल हुई जगहें'],
[/^(\d+) places?, (\d+) with a photo\. A place photo is picked up by every scene that uses it$/,(m)=>`${m[1]} जगहें, ${m[2]} की फ़ोटो है। जगह की फ़ोटो उसे इस्तेमाल करने वाले हर दृश्य में अपने-आप लगती है`],
[/^scenes? ([\d, ]+)$/,(m)=>`दृश्य ${m[1]}`],
[/^(.*) \((\d+) scenes\)$/,(m)=>`${m[1]} (${m[2]} दृश्य)`],
[/^(\d+) scenes · about (\d+)m (\d+)s · (\d+) approved · (\d+) stills approved · (\d+) with video$/,(m)=>`${m[1]} दृश्य · लगभग ${m[2]} मि ${m[3]} से · ${m[4]} मंज़ूर · ${m[5]} स्टिल मंज़ूर · ${m[6]} में वीडियो`],
[/^✍ Write missing scripts \((\d+)\)$/,(m)=>`✍ बाकी स्क्रिप्ट लिखें (${m[1]})`],
[/^↻ Rewrite image prompts for (.*)$/,(m)=>`↻ ${m[1]} के लिए इमेज प्रॉम्प्ट दोबारा लिखें`],
[/^🧪 Test the (\d+) riskiest first$/,(m)=>`🧪 पहले ${m[1]} सबसे जोखिम वाले जाँचें`],
[/^✨ Make (\d+) drafts? final$/,(m)=>`✨ ${m[1]} ड्राफ़्ट को फ़ाइनल बनाएँ`],
[/^(\d+) s$/,(m)=>`${m[1]} सेकंड`],
[/^Default \((\d+) s\)$/,(m)=>`डिफ़ॉल्ट (${m[1]} सेकंड)`],
[/^A scene with an approved still opens on that still \((\d+) ready now\)\. The others keep their own start\.$/,(m)=>`मंज़ूर स्टिल वाला दृश्य उसी स्टिल से खुलता है (अभी ${m[1]} तैयार)। बाकी अपनी शुरुआत रखते हैं।`]
];
let lang='en';try{lang=localStorage.getItem('cb_lang')||'en'}catch(e){}
function tr(s){
  const t=s.trim();if(!t)return s;
  let o=HI[t];
  if(o===undefined){for(const [re,f] of RX){const m=t.match(re);if(m){o=f(m);break}}}
  if(o===undefined)return s;
  return s.slice(0,s.length-s.trimStart().length)+o+s.slice(s.trimEnd().length);
}
const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,CODE:1};
function walk(root){
  if(root.nodeType===3){const v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;return}
  if(root.nodeType!==1||SKIP[root.nodeName])return;
  for(const a of ['title','placeholder','aria-label']){const v=root.getAttribute&&root.getAttribute(a);if(v){const n=tr(v);if(n!==v)root.setAttribute(a,n)}}
  for(const c of root.childNodes)walk(c);
}
function start(){
  if(lang==='hi'){
    document.documentElement.lang='hi';
    let busy=false;
    const ob=new MutationObserver(ms=>{if(busy)return;busy=true;try{for(const m of ms){if(m.type==='characterData')walk(m.target);else if(m.type==='attributes')walk(m.target);else m.addedNodes.forEach(walk)}}finally{busy=false}});
    walk(document.body);
    ob.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','placeholder']});
  }
  const hd=document.querySelector('header');
  if(hd){const b=document.createElement('button');b.className='b s';b.id='langBtn';b.style.marginLeft='8px';b.textContent=lang==='hi'?'English':'हिन्दी';
    b.title=lang==='hi'?'Switch the screens to English':'स्क्रीन हिन्दी में करें';
    b.onclick=()=>{try{localStorage.setItem('cb_lang',lang==='hi'?'en':'hi')}catch(e){}location.reload()};hd.appendChild(b)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.cbHI=HI;
})();
