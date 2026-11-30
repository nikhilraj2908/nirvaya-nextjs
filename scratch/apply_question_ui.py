import json
import re

def make_question_card(question_title, answer_html, q_id=""):
    if not q_id:
        q_id = re.sub(r'[^a-z0-9]+', '-', question_title.lower()).strip('-')
    
    return f'''<div class="mb-10 rounded-2xl border border-slate-200/90 bg-white shadow-2xs overflow-hidden not-prose">
  <div class="bg-gradient-to-r from-slate-50 via-white to-slate-50/70 p-5 sm:p-6 border-b border-slate-100 flex items-start gap-3.5">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0A1E3F] text-white text-xs font-extrabold uppercase tracking-wider shrink-0 shadow-2xs">
      <span class="text-[#DFBF64] font-bold">?</span>
      <span>QUESTION</span>
    </span>
    <div>
      <h2 id="{q_id}" class="text-xl sm:text-2xl font-heading font-extrabold text-[#0A1E3F] leading-snug">
        {question_title}
      </h2>
    </div>
  </div>

  <div class="px-5 sm:px-6 pt-4 pb-2 flex items-center gap-3">
    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[11px] font-bold uppercase tracking-wider">
      <svg class="w-3.5 h-3.5 text-emerald-600 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      <span>CLINICAL ANSWER</span>
    </span>
    <div class="h-px bg-slate-200/90 flex-1"></div>
  </div>

  <div class="p-5 sm:p-6 pt-2 text-slate-700 text-sm sm:text-base leading-relaxed space-y-3 font-normal">
    {answer_html}
  </div>
</div>'''

with open('./src/data/blogs.json', 'r', encoding='utf-8') as f:
    blogs = json.load(f)

# 1. Retina
retina_ans = '''<p>The retina is the thin, light-sensitive layer at the back of the eye. It works like the film of a camera, capturing images and sending them to the brain. Its centre, the macula, gives us sharp vision for reading and recognising faces.</p>
<p>Many retinal diseases cause no pain, and some damage vision permanently if not treated in time. Early diagnosis and treatment can protect your sight.</p>'''

retina_rest = '''<h2>Symptoms of retinal problems</h2>
<ul>
  <li>Blurred or distorted vision (straight lines looking wavy)</li>
  <li>Dark spots, cobwebs or floaters moving in your vision</li>
  <li>Flashes of light, especially in the dark</li>
  <li>A dark shadow or curtain coming across your vision</li>
  <li>Difficulty seeing at night</li>
  <li>A dark or blank spot in the centre of what you look at</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F] mb-2">Get emergency care the same day if you notice:</h3>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>A sudden shower of new floaters</li>
    <li>Flashes of light</li>
    <li>A curtain or shadow covering part of your vision</li>
    <li>Sudden loss of vision in one eye</li>
  </ul>
  <p class="text-xs text-rose-900 font-semibold pt-2">These can be signs of a retinal tear or detachment and need immediate treatment to prevent permanent blindness.</p>
</div>

<h2>Common retinal diseases</h2>

<h3>Diabetic retinopathy</h3>
<p>High blood sugar damages the small blood vessels of the retina. It is a leading cause of blindness in working-age adults. In the early stages, there are no symptoms. Later, vessels leak fluid (macular oedema) or bleed into the eye (vitreous haemorrhage).</p>

<h3>Retinal detachment</h3>
<p>The retina peels away from the back of the eye. This is an eye emergency. Warning signs: flashes, new floaters, a shadow over vision. Surgery is needed to put the retina back in place.</p>

<h3>Age-related macular degeneration (ARMD)</h3>
<p>Affects people over 50. The central part of the retina (macula) wears down, causing loss of reading and central vision. Two types: dry (slow) and wet (fast, treatable with eye injections).</p>

<h3>Retinal vein occlusion (RVO)</h3>
<p>A "blockage" in a vein of the retina, often linked to high blood pressure, diabetes or glaucoma. Causes sudden, painless drop in vision in one eye.</p>

<h3>Macular hole</h3>
<p>A small gap in the macula that causes central blur and a dark spot. Treated with surgery (vitrectomy).</p>

<h2>Treatment options</h2>
<ul>
  <li><strong>Retinal lasers:</strong> seal leaking vessels and prevent retinal detachment</li>
  <li><strong>Eye injections (anti-VEGF and steroids):</strong> reduce swelling and dry up abnormal vessels in diabetes and ARMD</li>
  <li><strong>Vitrectomy surgery:</strong> delicate microsurgery inside the eye for retinal detachment, bleeding, macular holes and severe diabetic eye disease</li>
  <li><strong>Medical management:</strong> strict control of blood sugar, blood pressure and cholesterol</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <h2 class="text-lg font-bold text-[#0A1E3F] mb-2">Who should get a retina check-up?</h2>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Anyone with diabetes: at least once a year, even if vision seems fine</li>
    <li>People with high blood pressure</li>
    <li>People with high minus power (myopia): the retina is stretched and thinner</li>
    <li>Anyone over 50</li>
    <li>Anyone who notices flashes, floaters or sudden vision changes</li>
  </ul>
</div>'''

# 2. Refractive Errors
refractive_ans = '''<p>For clear vision, light must focus exactly on the retina, the seeing layer at the back of the eye. When the eye's shape or lens does not focus light correctly, vision becomes blurred. This is called a refractive error, or needing "glasses power".</p>
<p>Refractive errors are the most common eye problem at all ages. They are easy to diagnose and can be corrected with glasses, contact lenses or laser surgery.</p>'''

refractive_rest = '''<h2>Types of refractive errors</h2>

<h3>Myopia (near-sightedness)</h3>
<p>You can see close objects clearly, but distant objects look blurry.</p>
<ul>
  <li>Caused by: the eyeball being slightly too long, or the cornea being too curved</li>
  <li>Signs: squinting to see the board or TV, holding books very close, headaches</li>
  <li>Common in: children, teenagers and people with high screen time</li>
</ul>

<h3>Hyperopia (far-sightedness)</h3>
<p>You may see distance better than near, but the eyes have to work extra hard, causing strain.</p>
<ul>
  <li>Caused by: the eyeball being too short, or the cornea too flat</li>
  <li>Signs: eye strain, headaches after reading, blurry near vision, aching around the eyes</li>
</ul>

<h3>Presbyopia (age-related near vision loss)</h3>
<p>Around age 40, everyone begins to have trouble reading small print, using mobile phones or threading a needle.</p>
<ul>
  <li>Caused by: the natural lens inside the eye losing its flexibility with age</li>
  <li>This is not a disease; it is a normal part of ageing</li>
  <li>Corrected with: reading glasses, bifocals, progressives, or laser surgery (PRESBYOND)</li>
</ul>

<h3>Astigmatism</h3>
<p>Vision is blurred or stretched out at both near and far distances.</p>
<ul>
  <li>Caused by: the cornea being shaped like a rugby ball instead of a round football</li>
  <li>Signs: eye strain, headaches, distorted vision, glare around lights</li>
  <li>Can occur alone or along with myopia or hyperopia</li>
</ul>

<h2>Signs in children</h2>
<p>Children rarely complain because they think everyone sees the way they do. Watch for:</p>
<ul>
  <li>Sitting too close to the TV or holding the phone close</li>
  <li>Squinting or tilting the head to look at things</li>
  <li>Frequent eye rubbing</li>
  <li>Complaints of headaches, especially after school</li>
  <li>Poor performance at school or difficulty copying from the board</li>
</ul>

<h2>Management</h2>
<ul>
  <li><strong>Eyeglasses:</strong> the safest and simplest way to correct vision</li>
  <li><strong>Contact lenses:</strong> good for active lifestyles; need proper cleaning and care</li>
  <li><strong>Refractive surgery (LASIK, SMILE, Contoura, ICL):</strong> permanent freedom from glasses for adults over 18 with stable numbers</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <h2 class="text-lg font-bold text-[#0A1E3F] mb-2">Tips for healthy eyes</h2>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Get an eye test once every year, especially for school-going children</li>
    <li>Encourage children to spend at least 1 to 2 hours outdoors daily (proven to slow myopia progression)</li>
    <li>Follow the 20-20-20 rule during screen use: every 20 minutes, look at something 20 feet away for 20 seconds</li>
  </ul>
</div>'''

# 3. Glaucoma
glaucoma_ans = '''<p>Glaucoma is an eye disease that slowly damages the optic nerve, which connects the eye to the brain. It is often caused by high pressure inside the eye.</p>
<p>It is called the "silent thief of sight" because it usually causes no pain and no early signs. Vision lost to glaucoma cannot be brought back, but early treatment can save the sight you have.</p>'''

glaucoma_rest = '''<h2>Symptoms</h2>
<ul>
  <li>Most people have no symptoms in the early stages</li>
  <li>Slow loss of side (peripheral) vision, like looking through a tunnel</li>
  <li>Frequent changes in reading glasses power</li>
  <li>Difficulty adjusting to dark rooms</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F] mb-2">Get emergency care the same day if you have:</h3>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Sudden, severe eye pain and headache</li>
    <li>Eye redness with blurred vision</li>
    <li>Nausea or vomiting along with eye pain</li>
    <li>Seeing rainbow-coloured circles (halos) around lights</li>
  </ul>
  <p class="text-xs text-rose-900 font-semibold pt-2">This is acute angle-closure glaucoma and needs treatment within hours to prevent permanent blindness.</p>
</div>

<h2>Types of glaucoma</h2>
<ul>
  <li><strong>Open-angle glaucoma:</strong> the most common type. Eye pressure builds up slowly without pain. Side vision fades gradually.</li>
  <li><strong>Angle-closure glaucoma:</strong> the drainage area gets blocked suddenly. Can cause severe pain, redness and rapid vision loss (an emergency).</li>
  <li><strong>Normal-tension glaucoma:</strong> the optic nerve gets damaged even when eye pressure is in the normal range.</li>
  <li><strong>Congenital glaucoma:</strong> present at birth or in early childhood. Signs: large, cloudy eyes, watering and light sensitivity.</li>
  <li><strong>Secondary glaucoma:</strong> caused by other eye conditions, eye injuries, long-term steroid eye drop use, or diabetes.</li>
</ul>

<h2>What happens if glaucoma is ignored?</h2>
<ul>
  <li>Glaucoma starts by taking away side vision, which is easy to miss</li>
  <li>Over time, vision narrows down until only central vision remains (tunnel vision)</li>
  <li>Without treatment, it eventually leads to complete, irreversible blindness</li>
  <li><strong>Key fact:</strong> vision lost to glaucoma cannot be restored; the only way to protect vision is early detection and continuous treatment</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <h2 class="text-lg font-bold text-[#0A1E3F] mb-2">Who should get checked?</h2>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Anyone aged 40 or above: at least once every 1 to 2 years</li>
    <li>Anyone with a family history of glaucoma (parents, siblings)</li>
    <li>People with diabetes or high blood pressure</li>
    <li>People with high minus power (myopia) or high plus power (hyperopia)</li>
    <li>Anyone who has used steroid eye drops, skin creams near the eyes, or steroid tablets for a long time</li>
    <li>Anyone who has had an eye injury in the past</li>
  </ul>
</div>'''

# 4. Dry Eye, Lazy Eye and Red Eye
dry_eye_q1 = make_question_card(
    "What is Dry Eye?",
    "<p>Dry eye happens when the eyes do not make enough tears, or the tears dry up too quickly. It is very common, especially with long screen use.</p>",
    "what-is-dry-eye"
)

lazy_eye_q2 = make_question_card(
    "What is Lazy Eye (Amblyopia)?",
    "<p>Lazy eye happens when one eye does not develop normal vision during childhood, even though the eye looks normal. The brain begins to ignore images from the weaker eye.</p>",
    "what-is-lazy-eye"
)

red_eye_q3 = make_question_card(
    "What Causes Red Eye?",
    "<p>Red eye is very common and can have many causes, from minor irritation to serious infections.</p>",
    "what-causes-red-eye"
)

dry_eye_full = f'''{dry_eye_q1}

<h2>Symptoms of Dry Eye</h2>
<ul>
  <li>Burning, stinging or itching</li>
  <li>A gritty, sandy feeling in the eyes</li>
  <li>Redness and tired eyes</li>
  <li>Blurred vision that clears on blinking</li>
  <li>Watering (the eye's reaction to dryness)</li>
</ul>

<p><strong>Common causes:</strong> long hours on phones and computers, air conditioning, ageing, contact lens use, diabetes, thyroid problems, some medicines and certain joint diseases.</p>

<h2>Treatment for Dry Eye</h2>
<ul>
  <li>Lubricating eye drops (artificial tears) and gels</li>
  <li>Warm compresses and eyelid cleaning</li>
  <li>Medicines to reduce inflammation of the eye surface</li>
  <li>Punctal plugs to keep tears in the eye longer</li>
  <li>Screen breaks and the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds</li>
</ul>

{lazy_eye_q2}

<h2>Signs to watch for in children</h2>
<ul>
  <li>An eye turning inward or outward (squint)</li>
  <li>Tilting the head to see</li>
  <li>Rubbing one eye or closing one eye</li>
  <li>Difficulty catching a ball or judging distance</li>
</ul>

<h2>Treatment (best done before age 7 to 8)</h2>
<ul>
  <li>Prescription glasses</li>
  <li>Eye patching (covering the stronger eye for a few hours daily to make the lazy eye work)</li>
  <li>Eye drops to temporarily blur the good eye</li>
</ul>
<p><strong>Common causes:</strong> squint, high glasses power in one eye, or cataract in childhood.</p>

{red_eye_q3}

<h2>Common causes of Red Eye</h2>
<ul>
  <li>Conjunctivitis (pink eye: viral, bacterial or allergic)</li>
  <li>Dry eye or eye strain</li>
  <li>Contact lens problems or overwear</li>
  <li>Burst blood vessel (subconjunctival haemorrhage, looks scary but usually harmless)</li>
  <li>Foreign body or scratch on the cornea</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F] mb-2">Warning signs: see an eye doctor the same day if the red eye comes with:</h3>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Eye pain or deep ache</li>
    <li>Sensitivity to light (photophobia)</li>
    <li>Blurred or reduced vision</li>
    <li>Yellow or green pus discharge</li>
    <li>Pupil size looks different</li>
  </ul>
</div>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <h2 class="text-lg font-bold text-[#0A1E3F] mb-2">Take care of your eyes</h2>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Never buy steroid eye drops over the counter without a doctor's prescription</li>
    <li>Wash hands before touching your eyes</li>
    <li>Do not sleep with contact lenses on</li>
    <li>Take regular screen breaks</li>
  </ul>
</div>'''

# 5. Cornea
cornea_ans = '''<p>The cornea is the clear, dome-shaped window at the front of the eye. It protects the eye and helps focus light so you can see clearly.</p>
<p>When the cornea gets infected, injured, scarred or loses its shape, vision becomes blurred. Most corneal problems can be treated well if seen early.</p>'''

cornea_rest = '''<h2>Symptoms of corneal problems</h2>
<ul>
  <li>Eye pain or a feeling that something is in the eye</li>
  <li>Redness of the eye</li>
  <li>Watering or discharge</li>
  <li>Blurred or hazy vision</li>
  <li>Sensitivity to light</li>
  <li>A white spot on the black part of the eye</li>
  <li>Frequently changing glasses power, or distorted vision</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F] mb-2">See an eye doctor the same day if you have:</h3>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Eye pain after an injury (stick, leaf, nail, chemical)</li>
    <li>Severe pain and redness with contact lens wear</li>
    <li>A visible white spot on the clear cornea</li>
    <li>Sudden drop in vision with eye redness</li>
  </ul>
</div>

<h2>Common corneal conditions</h2>

<h3>Corneal infections and ulcers</h3>
<p>Caused by bacteria, fungi, viruses or parasites. Common after eye injuries, scratches, or from dirty contact lenses. Needs prompt treatment with antibiotic or antifungal eye drops to prevent permanent scarring.</p>

<h3>Keratoconus</h3>
<p>The cornea becomes thin and bulges outward like a cone instead of a smooth dome. Usually starts in teenagers and young adults. Symptoms: fast-changing glasses numbers, astigmatism, distorted vision. Treated with special lenses and corneal cross-linking (C3R) to stop it from worsening.</p>

<h3>Corneal abrasions and injuries</h3>
<p>Scratches from fingernails, paper edges, tree branches or dust particles. Painful, but most heal in a few days with proper care and antibiotic drops.</p>

<h3>Corneal dystrophies</h3>
<p>Inherited conditions where cloudy material builds up in the cornea over time. Examples include Fuchs' dystrophy and granular dystrophy.</p>

<h3>Pterygium</h3>
<p>A fleshy, non-cancerous growth on the white part that slowly grows onto the cornea. Caused by long exposure to sunlight, wind and dust. If it affects vision, it can be removed with surgery.</p>

<h2>Treatment available</h2>
<ul>
  <li>Targeted eye drops (antibiotic, antifungal, antiviral, lubricating)</li>
  <li>Corneal cross-linking (C3R) to strengthen the cornea in keratoconus</li>
  <li>Special contact lenses: rose-K, rigid gas permeable (RGP) and scleral lenses for irregular corneas</li>
  <li>Corneal transplant (keratoplasty): replacing a damaged cornea with a clear donor cornea</li>
  <li>Pterygium surgery with conjunctival autograft</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <h2 class="text-lg font-bold text-[#0A1E3F] mb-2">Protect your cornea</h2>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Wear protective glasses when doing carpentry, gardening, welding or using tools</li>
    <li>Never rub your eyes hard, especially if you have allergies or keratoconus</li>
    <li>Clean and store contact lenses properly; never use tap water; do not sleep with lenses on</li>
    <li>Never use over-the-counter steroid eye drops without a doctor's advice</li>
  </ul>
</div>'''

# 6. Computer Vision Syndrome
cvs_ans = '''<p>Computer vision syndrome, also called digital eye strain, is a group of eye and body complaints caused by long hours on computers, laptops, phones and tablets.</p>
<p>It affects people of all ages: office workers, students, gamers and children in online classes. The good news: it is easy to prevent and treat.</p>'''

cvs_rest = '''<h2>Symptoms</h2>
<ul>
  <li>Tired, aching or heavy eyes</li>
  <li>Dry, burning or gritty eyes</li>
  <li>Redness and watering</li>
  <li>Blurred vision (especially when looking away from the screen)</li>
  <li>Difficulty focusing</li>
  <li>Headaches, especially around the eyes or forehead</li>
  <li>Neck, shoulder and back pain</li>
</ul>

<h2>Why does it happen?</h2>
<ul>
  <li><strong>Reduced blinking:</strong> we normally blink 15 to 20 times a minute. While looking at screens, this drops to 5 to 7 times. Tears dry up quickly, leaving the eye surface dry and irritated.</li>
  <li><strong>Continuous near focusing:</strong> the eye muscles must work constantly to keep the screen in focus, causing muscle fatigue.</li>
  <li><strong>Screen glare and poor contrast:</strong> bad lighting, reflections and tiny fonts make the eyes work harder.</li>
  <li><strong>Uncorrected glasses power:</strong> even a small uncorrected power causes extra strain during screen work.</li>
  <li><strong>Poor posture:</strong> sitting at the wrong height or distance strains the neck and eyes.</li>
</ul>

<h2>Prevention: simple screen habits</h2>
<ul>
  <li><strong>Follow the 20-20-20 rule:</strong> every 20 minutes, look at something 20 feet away for 20 seconds. This relaxes the focusing muscles.</li>
  <li><strong>Blink consciously:</strong> remember to blink fully to keep the eyes wet.</li>
  <li><strong>Screen position:</strong> keep the screen about an arm's length away (20 to 28 inches), with the top of the screen at or slightly below eye level. You should look slightly downward.</li>
  <li><strong>Fix the lighting:</strong> avoid glare from windows or bright overhead lights. Use an anti-glare screen filter if needed.</li>
  <li><strong>Adjust display settings:</strong> increase font size so you can read comfortably. Set brightness to match the room lighting.</li>
  <li><strong>Use lubricating eye drops:</strong> preservative-free artificial tears help keep eyes moist during long work hours.</li>
</ul>

<h2>Treatment</h2>
<ul>
  <li>Comprehensive eye check-up to check for any uncorrected glasses power</li>
  <li>Computer glasses: specially powered lenses with anti-reflective coating for your working distance</li>
  <li>Preservative-free lubricating eye drops for dryness</li>
  <li>Warm compresses for tired, dry eyes</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <h2 class="text-lg font-bold text-[#0A1E3F] mb-2">When to see an eye doctor</h2>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Eye strain or headaches continue despite taking breaks</li>
    <li>Vision remains blurry after resting</li>
    <li>Eyes are persistently red, dry or painful</li>
    <li>You have double vision</li>
  </ul>
</div>'''

# 7. Refractive Surgery
surgery_ans = '''<p>Refractive surgery corrects glasses power so you can see clearly without (or with much less dependence on) glasses or contact lenses. It treats:</p>
<ul>
  <li>Myopia (minus power, difficulty seeing far)</li>
  <li>Hyperopia (plus power)</li>
  <li>Astigmatism (cylindrical power)</li>
  <li>Presbyopia (reading glasses needed after 40)</li>
</ul>
<p>Most procedures take only a few minutes per eye, are done under numbing drops, and allow you to return to normal activities in a day or two.</p>'''

surgery_rest = '''<h2>Types of refractive surgery</h2>

<h3>LASIK</h3>
<p>The most common and popular procedure. A thin flap is created on the cornea with a laser, the cornea underneath is reshaped to correct power, and the flap is replaced. Healing is fast, with clear vision usually by the next day.</p>

<h3>Contoura Vision (topography-guided LASIK)</h3>
<p>An advanced form of LASIK that maps 22,000 elevation points on your cornea. It fixes not just the glasses power but also tiny irregularities on the cornea, giving sharper vision and better night vision.</p>

<h3>PRESBYOND (laser blended vision)</h3>
<p>Designed for people aged 40 and above who need reading glasses. One eye is tuned for distance, the other for near, and the brain blends the images. You can see far, intermediate (computer) and near without glasses.</p>

<h3>SMILE (keyhole laser surgery)</h3>
<p>A flapless, keyhole procedure. The laser creates a small disc of tissue inside the cornea, which is removed through a tiny 2 to 4 mm opening. No flap means less risk of dry eye and great stability for active or sports-oriented people.</p>

<h3>PRK (surface laser)</h3>
<p>No flap is created; the laser works directly on the surface of the cornea. Ideal for people with thin corneas. Recovery takes 3 to 5 days.</p>

<h3>ICL (implantable contact lens)</h3>
<p>For high power (up to -18 or more) or thin corneas where laser cannot be done. A tiny, soft lens is placed inside the eye behind the iris. The cornea is not cut or reshaped. The lens can be removed later if ever needed.</p>

<h2>Are you a good candidate?</h2>
<p>You may be suitable if you:</p>
<ul>
  <li>Are 18 years or older</li>
  <li>Have had stable glasses power for at least 1 year</li>
  <li>Have healthy eyes with no active infection, severe dry eye or keratoconus</li>
  <li>Are not pregnant or breastfeeding</li>
</ul>
<p>A detailed pre-surgery check (Pentacam scan, corneal thickness measurement, retina check) confirms your suitability.</p>

<h2>Surgery day and recovery</h2>
<ul>
  <li>Takes only 10 to 15 minutes for both eyes</li>
  <li>Numbing eye drops are used: no needles, no pain during surgery</li>
  <li>You can go home the same day (day care)</li>
  <li>Most people return to desk work and normal routines within 24 to 48 hours</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <h2 class="text-lg font-bold text-[#0A1E3F] mb-2">Common questions</h2>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li><strong>Is it permanent?</strong> Yes, the corneal reshaping is permanent.</li>
    <li><strong>Does it hurt?</strong> No, numbing drops keep the eyes comfortable. Some mild scratchiness for a few hours after is normal.</li>
    <li><strong>Can both eyes be done on the same day?</strong> Yes, in almost all cases.</li>
  </ul>
</div>'''

# Apply to blogs
for b in blogs:
    slug = b['slug']
    if 'retina' in slug:
        b['body'] = f"{make_question_card('What is the Retina?', retina_ans, 'what-is-the-retina')}\n\n{retina_rest}"
    elif 'refractive-errors' in slug:
        b['body'] = f"{make_question_card('What are Refractive Errors?', refractive_ans, 'what-are-refractive-errors')}\n\n{refractive_rest}"
    elif 'glaucoma' in slug:
        b['body'] = f"{make_question_card('What is Glaucoma?', glaucoma_ans, 'what-is-glaucoma')}\n\n{glaucoma_rest}"
    elif 'dry-eye' in slug:
        b['body'] = dry_eye_full
    elif 'cornea' in slug:
        b['body'] = f"{make_question_card('What is the Cornea?', cornea_ans, 'what-is-the-cornea')}\n\n{cornea_rest}"
    elif 'computer-vision' in slug:
        b['body'] = f"{make_question_card('What is Computer Vision Syndrome (CVS)?', cvs_ans, 'what-is-computer-vision-syndrome-cvs')}\n\n{cvs_rest}"
    elif 'refractive-surgery' in slug:
        b['body'] = f"{make_question_card('What is Refractive Surgery?', surgery_ans, 'what-is-refractive-surgery')}\n\n{surgery_rest}"

with open('./src/data/blogs.json', 'w', encoding='utf-8') as f:
    json.dump(blogs, f, indent=2, ensure_ascii=False)

print("Successfully applied Question UI card to all 7 document articles!")
