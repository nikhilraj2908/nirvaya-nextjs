import json
import re

def slugify(text):
    text = text.lower()
    text = re.sub(r'[^a-z0-9]+', '-', text)
    return text.strip('-')

def make_question_card(question, answer_html):
    s = slugify(question)
    return f'''<div class="mb-10 rounded-2xl border border-slate-200/90 bg-white shadow-2xs overflow-hidden not-prose">
  <div class="bg-gradient-to-r from-slate-50 via-white to-slate-50/70 p-4 sm:p-5 border-b border-slate-100 flex items-start gap-3.5">
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0A1E3F] text-white text-xs font-extrabold uppercase tracking-wider shrink-0 shadow-2xs">
      <span class="text-[#DFBF64] font-bold">?</span>
      <span>QUESTION</span>
    </span>
    <div>
      <h3 id="{s}" class="text-base sm:text-lg md:text-xl font-heading font-bold text-[#0A1E3F] leading-snug m-0 p-0 border-none">
        {question}
      </h3>
    </div>
  </div>

  <div class="px-4 sm:px-5 pt-3 pb-1.5 flex items-center gap-3">
    <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[11px] font-bold uppercase tracking-wider">
      <svg class="w-3.5 h-3.5 text-emerald-600 font-bold" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      <span>CLINICAL ANSWER</span>
    </span>
    <div class="h-px bg-slate-200/90 flex-1"></div>
  </div>

  <div class="p-4 sm:p-5 pt-2 text-slate-700 text-sm sm:text-base leading-relaxed space-y-3 font-normal">
    {answer_html}
  </div>
</div>'''

def make_emergency_alert(title, items, note=""):
    s = slugify(title)
    li_html = "".join([f"<li>{item}</li>" for item in items])
    note_html = f"<p class=\"mt-3 font-semibold text-rose-900\">{note}</p>" if note else ""
    return f'''<div class="my-8 rounded-2xl border border-rose-200 bg-rose-50/70 p-6 text-rose-950 not-prose">
  <div class="flex items-center gap-2.5 mb-3 text-rose-700 font-bold">
    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
    <h3 id="{s}" class="text-lg font-bold text-rose-900">{title}</h3>
  </div>
  <ul class="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-rose-900">
    {li_html}
  </ul>
  {note_html}
</div>'''

def build_cvs():
    q1_ans = '''<p>Computer vision syndrome, also called digital eye strain, is a group of eye and body complaints caused by long hours on computers, laptops, phones and tablets.</p>
<p>It affects people of all ages: office workers, students, gamers and children in online classes. The good news: it is easy to prevent and treat.</p>'''
    card1 = make_question_card("What is Computer Vision Syndrome (CVS)?", q1_ans)

    symptoms_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Symptoms</h3>
<ul>
  <li>Tired, aching or heavy eyes</li>
  <li>Dry, burning or gritty eyes</li>
  <li>Redness and watering</li>
  <li>Blurred vision (especially when looking away from the screen)</li>
  <li>Difficulty focusing</li>
  <li>Headaches, especially around the eyes or forehead</li>
  <li>Neck, shoulder and back pain</li>
</ul>'''

    q2_ans = '''<ul>
  <li><strong>Reduced blinking:</strong> we normally blink 15 to 20 times a minute. While looking at screens, this drops to 5 to 7 times. Tears dry up quickly, leaving the eye surface dry and irritated.</li>
  <li><strong>Continuous near focusing:</strong> the eye muscles must work constantly to keep the screen in focus, causing muscle fatigue.</li>
  <li><strong>Screen glare and poor contrast:</strong> bad lighting, reflections and tiny fonts make the eyes work harder.</li>
  <li><strong>Uncorrected glasses power:</strong> even a small uncorrected power causes extra strain during screen work.</li>
  <li><strong>Poor posture:</strong> sitting at the wrong height or distance strains the neck and eyes.</li>
</ul>'''
    card2 = make_question_card("Why does it happen?", q2_ans)

    prevention_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Prevention: simple screen habits</h3>
<ul>
  <li><strong>Follow the 20-20-20 rule:</strong> every 20 minutes, look at something 20 feet away for 20 seconds. This relaxes the eye muscles.</li>
  <li><strong>Blink often and consciously:</strong> remind yourself to blink fully, not just flutter the eyelids.</li>
  <li><strong>Adjust your screen:</strong> keep it an arm's length away (about 50 to 60 cm), with the top of the screen at or slightly below eye level. You should be looking slightly down.</li>
  <li><strong>Good lighting:</strong> avoid glare from windows or bright overhead lights. Position the screen so lights are not reflected in it. Use anti-glare screen filters if needed.</li>
  <li><strong>Text size and contrast:</strong> make font sizes comfortable to read without leaning forward. Black text on a white background is easiest on the eyes.</li>
  <li><strong>Posture:</strong> sit upright with feet flat on the floor, thighs parallel to the ground, and back supported.</li>
  <li><strong>Take regular breaks:</strong> get up, walk around and stretch for a couple of minutes every hour.</li>
  <li><strong>Avoid screens before sleep:</strong> stop screen use at least 1 hour before bedtime, and avoid screens in a dark room.</li>
  <li><strong>For children:</strong> encourage outdoor play and limit recreational screen time. Outdoor light helps healthy eye development.</li>
</ul>'''

    treatment_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Treatment</h3>
<ul>
  <li><strong>Lubricating eye drops (artificial tears):</strong> keep the eyes moist and comfortable. Use preservative-free drops if needed often.</li>
  <li><strong>Correct glasses power:</strong> get your eyes checked. Even a minor cylinder or reading power change makes a big difference.</li>
  <li><strong>Computer glasses:</strong> specially powered for screen distance (intermediate distance), often with an anti-reflective coating to reduce glare and blue-light reflections.</li>
  <li><strong>Address underlying dry eye:</strong> warm compresses, eyelid cleaning and medicines when advised by the doctor.</li>
</ul>'''

    q3_ans = '''<p>See an eye doctor if your symptoms do not improve with screen breaks, if you have frequent headaches, or if your vision stays blurred. A simple eye check-up can find the cause and the right solution.</p>
<p class="font-semibold text-[#0A1E3F]">Protect your eyes in the digital age. Book your eye check-up with us today.</p>'''
    card3 = make_question_card("When to see an eye doctor?", q3_ans)

    return f"{card1}\n\n{symptoms_html}\n\n{card2}\n\n{prevention_html}\n\n{treatment_html}\n\n{card3}"

def build_dry_eye():
    q1_ans = '''<p>Dry eye happens when the eyes do not make enough tears, or the tears dry up too quickly. It is very common, especially with long screen use.</p>'''
    card1 = make_question_card("What is Dry Eye?", q1_ans)

    symptoms_dry = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Symptoms of Dry Eye</h3>
<ul>
  <li>Burning, stinging or itching</li>
  <li>A gritty, sandy feeling in the eyes</li>
  <li>Redness and tired eyes</li>
  <li>Blurred vision that clears on blinking</li>
  <li>Watering (the eye's reaction to dryness)</li>
</ul>

<p><strong>Common causes:</strong> long hours on phones and computers, air conditioning, ageing, contact lens use, diabetes, thyroid problems, some medicines and certain joint diseases.</p>

<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Treatment for Dry Eye</h3>
<ul>
  <li>Lubricating eye drops (artificial tears) and gels</li>
  <li>Warm compresses and eyelid cleaning</li>
  <li>Medicines to reduce inflammation of the eye surface</li>
  <li>Punctal plugs to keep tears in the eye longer</li>
  <li>Screen breaks and the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds</li>
</ul>'''

    q2_ans = '''<p>In a young child, when one eye does not develop clear vision because it is not being used properly, the brain begins to favor the other eye. If not treated in early childhood (ideally before age 7 to 8), the vision in the lazy eye may never develop fully.</p>
<p><strong>Causes:</strong> A high glasses power in one or both eyes, a squint (misaligned eyes), or anything blocking vision (such as a childhood cataract or droopy eyelid).</p>'''
    card2 = make_question_card("What is Lazy Eye (Amblyopia)?", q2_ans)

    lazy_signs = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Signs in Children</h3>
<ul>
  <li>Sitting too close to the TV</li>
  <li>Squinting, tilting the head or closing one eye to see</li>
  <li>Frequent eye rubbing</li>
  <li>One eye turning in or out</li>
  <li>Difficulty catching a ball or judging depth</li>
</ul>
<p>Because children do not know they see poorly, regular childhood eye check-ups are important.</p>

<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Treatment for Lazy Eye</h3>
<ul>
  <li>Correct glasses, worn all the time</li>
  <li>Patching the good eye for some hours a day to make the weaker eye work</li>
  <li>Atropine eye drops to blur the good eye, as an alternative to patching</li>
  <li>Vision exercises when advised</li>
  <li>Squint or cataract surgery when needed</li>
</ul>'''

    q3_ans = '''<p>A red eye is a common problem. Most causes are mild, but some can threaten vision.</p>
<p><strong>Common causes:</strong></p>
<ul>
  <li><strong>Conjunctivitis ("eye flu"):</strong> Infection by bacteria or virus. Redness, watering, discharge, sticky eyelids in the morning. Spreads easily; wash hands often.</li>
  <li><strong>Allergy:</strong> Itching, watering and redness, often seasonal.</li>
  <li><strong>Dry eye:</strong> Burning and grittiness.</li>
  <li><strong>Subconjunctival haemorrhage:</strong> A bright red patch on the white of the eye caused by a broken tiny blood vessel. Usually painless, caused by coughing, rubbing or high blood pressure, and clears on its own in 1 to 2 weeks.</li>
  <li><strong>Corneal ulcer or infection:</strong> Very serious. Needs immediate care.</li>
  <li><strong>Acute glaucoma:</strong> Sudden high pressure, severe pain, headache and blurred vision. An emergency.</li>
</ul>'''
    card3 = make_question_card("What Causes Red Eye?", q3_ans)

    red_warning = make_emergency_alert(
        "Warning Signs: See an eye doctor the same day if the red eye comes with",
        [
            "Pain or a white spot on the black part of the eye",
            "Blurred vision",
            "Sensitivity to light",
            "An injury or a chemical splash (wash the eye with plenty of clean water first)",
            "A baby or young child with a red eye"
        ],
        "Never use steroid eye drops without an eye doctor's prescription, as they can cause serious harm."
    )

    take_care = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Take Care of Your Eyes</h3>
<ul>
  <li>Wash hands often and do not share towels or eye drops during eye flu</li>
  <li>Do not rub your eyes</li>
  <li>Take regular screen breaks</li>
  <li>Get children's eyes checked early and regularly</li>
</ul>
<p class="font-semibold text-[#0A1E3F]">Healthy eyes, happy life. Book your eye check-up with us today.</p>'''

    return f"{card1}\n\n{symptoms_dry}\n\n{card2}\n\n{lazy_signs}\n\n{card3}\n\n{red_warning}\n\n{take_care}"

def build_retina():
    q1_ans = '''<p>The retina is the thin, light-sensitive layer at the back of the eye. It works like the film of a camera, capturing images and sending them to the brain. Its centre, the macula, gives us sharp vision for reading and recognising faces.</p>
<p>Many retinal diseases cause no pain, and some damage vision permanently if not treated in time. Early diagnosis and treatment can save sight.</p>'''
    card1 = make_question_card("What is the Retina?", q1_ans)

    symptoms_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Symptoms of Retinal Problems</h3>
<ul>
  <li>Blurred or reduced vision</li>
  <li>Straight lines looking wavy or bent</li>
  <li>A dark or empty spot in the centre of vision</li>
  <li>Floaters: small dots, threads or cobwebs moving in your vision</li>
  <li>Difficulty seeing at night</li>
  <li>Colours looking faded</li>
</ul>'''

    detachment_alert = make_emergency_alert(
        "Get emergency care the same day if you notice:",
        [
            "A sudden shower of new floaters",
            "Flashes of light",
            "A curtain or shadow covering part of your vision",
            "Sudden loss of vision in one eye"
        ],
        "These can be signs of a retinal detachment, which needs urgent treatment to save sight."
    )

    diseases_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Common Retinal Diseases</h3>
<ul>
  <li><strong>Diabetic retinopathy:</strong> Diabetes damages the small blood vessels of the retina, causing leakage, swelling or bleeding. It often has no symptoms until vision is badly affected. Every person with diabetes needs a retina check-up every year.</li>
  <li><strong>Age-related macular degeneration (AMD):</strong> Damage to the macula in people over 50, causing blurred or distorted central vision.</li>
  <li><strong>Retinal detachment:</strong> The retina peels away from the back of the eye. It is an emergency and needs surgery quickly.</li>
  <li><strong>Retinal vein occlusion:</strong> A blocked vein in the retina causes sudden blurring. It is linked to high blood pressure, diabetes and high cholesterol.</li>
  <li><strong>Retinopathy of prematurity (ROP):</strong> Abnormal blood vessel growth in the retina of premature and low-birth-weight babies. Can cause blindness if not screened and treated in time.</li>
  <li><strong>Macular hole:</strong> A small break in the centre of the retina, causing blurred and distorted central vision.</li>
  <li><strong>Retinitis pigmentosa:</strong> An inherited condition starting with night blindness and gradual loss of side vision.</li>
  <li><strong>Uveitis:</strong> Inflammation inside the eye, which can affect the retina and cause pain, redness, floaters and blurred vision.</li>
</ul>

<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Treatment Options</h3>
<p>The retina is examined with dilating drops, followed by scans such as OCT (a quick, painless scan of the retinal layers) and fundus photography or angiography when needed.</p>
<ul>
  <li><strong>Anti-VEGF injections:</strong> Medicines injected into the eye to stop leakage and abnormal blood vessels in diabetic retinopathy, AMD and vein occlusion. The procedure is quick and done under numbing drops.</li>
  <li><strong>Laser treatment:</strong> Seals leaking vessels, treats diabetic retinopathy and ROP, and seals retinal tears before they cause detachment.</li>
  <li><strong>Vitrectomy surgery:</strong> Advanced surgery to repair retinal detachment, macular holes, bleeding inside the eye and advanced diabetic eye disease.</li>
  <li><strong>Steroid implants and medicines:</strong> For swelling of the retina and inflammation (uveitis).</li>
  <li><strong>ROP screening and treatment:</strong> Timely eye checks for premature babies, with laser or injection when needed.</li>
  <li><strong>Control of diabetes, blood pressure and cholesterol:</strong> Essential to protect the retina along with eye treatment.</li>
</ul>
<p>Many retinal treatments need regular follow-up visits. Keeping these appointments is key to protecting your vision.</p>'''

    q2_ans = '''<ul>
  <li>Everyone with diabetes, at least once a year</li>
  <li>People with high blood pressure</li>
  <li>Adults above 50 years of age</li>
  <li>People with high myopia (high minus power)</li>
  <li>Premature or low-birth-weight babies</li>
  <li>Anyone with a family history of retinal disease</li>
</ul>
<p class="font-semibold text-[#0A1E3F]">Your retina cannot be seen in the mirror, but we can check it. Book your retina check-up with us today.</p>'''
    card2 = make_question_card("Who should get a retina check-up?", q2_ans)

    return f"{card1}\n\n{symptoms_html}\n\n{detachment_alert}\n\n{diseases_html}\n\n{card2}"

def build_glaucoma():
    q1_ans = '''<p>Glaucoma is an eye disease that slowly damages the optic nerve, which connects the eye to the brain. It is often caused by high pressure inside the eye.</p>
<p>It is called the "silent thief of sight" because it usually causes no pain and no early signs. Vision lost to glaucoma cannot be brought back, but early treatment can save the sight you have.</p>'''
    card1 = make_question_card("What is Glaucoma?", q1_ans)

    symptoms_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Symptoms</h3>
<p>Early glaucoma usually has no symptoms. Only an eye check-up can find it.</p>
<p><strong>As it progresses, you may notice:</strong></p>
<ul>
  <li>Slowly losing side vision</li>
  <li>Bumping into things or missing steps</li>
  <li>Trouble seeing in dim light</li>
  <li>Seeing only straight ahead ("tunnel vision") in late stages</li>
</ul>'''

    alert_html = make_emergency_alert(
        "Get emergency care the same day if you have:",
        [
            "Sudden, severe eye pain and a red eye",
            "Sudden blurred vision",
            "Coloured rings (haloes) around lights",
            "Headache with nausea or vomiting"
        ],
        "This can be acute angle-closure glaucoma, an emergency needing immediate treatment to save vision. In babies and children, watch for large or cloudy eyes, watering, or sensitivity to light."
    )

    types_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Types of Glaucoma</h3>
<ul>
  <li><strong>Open-angle glaucoma:</strong> The most common type. It develops slowly, without pain or warning. Fluid drains too slowly, and pressure builds up over years.</li>
  <li><strong>Angle-closure glaucoma:</strong> The drainage angle gets blocked, often suddenly. Can cause severe pain and quick vision loss. Common in Asian eyes.</li>
  <li><strong>Normal-tension glaucoma:</strong> Nerve damage happens even though eye pressure is normal. Blood supply to the optic nerve may be a factor.</li>
  <li><strong>Secondary glaucoma:</strong> Caused by other eye problems, eye injuries, diabetes, inflammation (uveitis), advanced cataracts, or long-term steroid use (especially steroid eye drops).</li>
  <li><strong>Childhood glaucoma:</strong> Present at birth or in early childhood. Needs early diagnosis and treatment to save the child's vision.</li>
</ul>'''

    q2_ans = '''<p>Glaucoma is a permanent, irreversible condition if left untreated:</p>
<ul>
  <li>Side vision keeps shrinking</li>
  <li>Permanent blindness in one or both eyes</li>
  <li>Falls and accidents due to poor side vision</li>
  <li>Difficulty driving, reading and doing daily tasks on your own</li>
  <li>In some types, a painful eye</li>
  <li>In children, lifelong weak vision</li>
</ul>'''
    card2 = make_question_card("What happens if glaucoma is ignored?", q2_ans)

    q3_ans = '''<p><strong>Get a glaucoma check-up if you:</strong></p>
<ul>
  <li>Are above 40 years of age</li>
  <li>Have a family member with glaucoma</li>
  <li>Have diabetes or high blood pressure</li>
  <li>Wear high-power glasses</li>
  <li>Use steroid medicines (drops, tablets, creams or inhalers)</li>
  <li>Have had an eye injury or eye surgery</li>
</ul>
<p class="font-semibold text-[#0A1E3F]">Glaucoma gives no warning, but a simple check-up can find it early. Protect your sight. Book your glaucoma screening with us today.</p>'''
    card3 = make_question_card("Who should get checked for Glaucoma?", q3_ans)

    treatment_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Treatment</h3>
<p>Treatment lowers eye pressure to protect the optic nerve. It cannot bring back lost vision, but it stops or slows further damage.</p>
<ul>
  <li><strong>Eye drops:</strong> The most common first treatment. They lower eye pressure. They must be used every day, usually for life.</li>
  <li><strong>Laser treatment:</strong> A quick, outpatient procedure to improve fluid drainage or open the drainage angle. Often helps reduce the need for drops.</li>
  <li><strong>Surgery (trabeculectomy or tube shunt):</strong> Recommended when drops and laser cannot control the pressure. A new drainage path is created for eye fluid.</li>
</ul>'''

    return f"{card1}\n\n{symptoms_html}\n\n{alert_html}\n\n{types_html}\n\n{card2}\n\n{treatment_html}\n\n{card3}"

def build_cornea():
    q1_ans = '''<p>The cornea is the clear, dome-shaped front window of the eye. It covers the iris (coloured part) and the pupil. Its job is to let light into the eye and focus it clearly onto the retina.</p>
<p>To see well, the cornea must stay clear, smooth and healthy. Any injury, infection or disease of the cornea can make it cloudy, distorted or painful, leading to reduced vision or blindness.</p>'''
    card1 = make_question_card("What is the Cornea?", q1_ans)

    symptoms_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Symptoms of Corneal Problems</h3>
<ul>
  <li>Eye pain or a feeling that something is in the eye</li>
  <li>Redness of the eye</li>
  <li>Watering or discharge</li>
  <li>Blurred or hazy vision</li>
  <li>Sensitivity to light</li>
  <li>A white spot on the black part of the eye</li>
  <li>Frequently changing glasses power, or distorted vision</li>
</ul>'''

    alert_html = make_emergency_alert(
        "Emergency Signs: See an eye doctor the same day if you have:",
        [
            "Eye pain with redness and watering",
            "A white spot on the cornea",
            "Poor vision after an eye injury, foreign body (dust, metal, insect), or chemical splash",
            "Pain or redness in a contact lens wearer"
        ],
        "A corneal ulcer can worsen within hours and cause permanent scarring or loss of the eye if not treated urgently."
    )

    conditions_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Common Corneal Conditions</h3>
<ul>
  <li><strong>Corneal ulcer (keratitis):</strong> A serious infection of the cornea caused by bacteria, fungi, viruses or parasites. Common after an injury (especially from plant matter, dust or sand) or in contact lens wearers. Needs immediate medical care.</li>
  <li><strong>Keratoconus:</strong> The cornea thins and bulges forward into a cone shape, causing blurred, distorted vision and rapidly changing cylindrical glasses power. Usually starts in the teenage years or twenties.</li>
  <li><strong>Corneal abrasions and foreign bodies:</strong> Scratches from fingernails, tree branches or dust, or small particles of metal or grit stuck on the cornea. Common in factory, farm and construction workers.</li>
  <li><strong>Chemical injuries:</strong> Acid, lime (chuna), detergents or cleaning fluids splashed into the eye. A medical emergency.</li>
  <li><strong>Corneal dystrophies:</strong> Inherited conditions where abnormal material builds up in the cornea over time, causing cloudiness.</li>
  <li><strong>Dry eye disease:</strong> A lack of good-quality tears leaves the cornea dry, irritated and prone to damage.</li>
  <li><strong>Pterygium:</strong> A fleshy growth that spreads from the corner of the eye onto the cornea, often caused by long sun, wind and dust exposure.</li>
</ul>

<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Treatment Available</h3>
<ul>
  <li><strong>Medicines and eye drops:</strong> Antibiotic, antifungal or antiviral drops for infections; lubricating drops for dry eye; allergy drops. Never use steroid drops without a doctor's prescription.</li>
  <li><strong>Corneal collagen cross-linking (CXL):</strong> A safe procedure to strengthen the cornea and stop keratoconus from getting worse. Early diagnosis makes all the difference.</li>
  <li><strong>Specialised contact lenses:</strong> Rose K and scleral lenses give clear vision in keratoconus and irregular corneas when glasses no longer help.</li>
  <li><strong>Pterygium surgery:</strong> Removal of the growth with a conjunctival graft, with very low risk of return.</li>
  <li><strong>Corneal transplant (keratoplasty):</strong> Replacing a scarred, cloudy or diseased cornea with a clear donor cornea from an eye bank. Techniques include full-thickness (PK) and modern partial-thickness transplants (DALK, DSEK, DMEK), which heal faster and have a lower rejection risk.</li>
  <li><strong>Amniotic membrane grafting and ocular surface surgery:</strong> For non-healing ulcers and severe surface damage.</li>
</ul>

<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Tips for Healthy Corneas</h3>
<ul>
  <li>Wear protective glasses during workshop, farm, construction and gardening work</li>
  <li>Clean and wear contact lenses as instructed; never sleep in lenses or wash them in tap water</li>
  <li>Wash eyes immediately with plenty of clean water for 15 to 20 minutes if chemicals splash in, then see a doctor at once</li>
  <li>Do not rub your eyes, especially children with allergies, as rubbing worsens keratoconus</li>
</ul>
<p class="font-semibold text-[#0A1E3F]">Clear vision begins with a healthy cornea. Book your cornea check-up with us today.</p>'''

    return f"{card1}\n\n{symptoms_html}\n\n{alert_html}\n\n{conditions_html}"

def build_refractive_errors():
    q1_ans = '''<p>Refractive errors are the most common cause of poor vision. They happen when the shape of the eye does not bend (refract) light properly, so images do not focus sharply on the retina.</p>
<p>They are not a disease. In most cases, they can be easily and fully corrected with glasses, contact lenses or refractive surgery.</p>'''
    card1 = make_question_card("What are Refractive Errors?", q1_ans)

    types_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Types of Refractive Errors</h3>

<h3>Myopia (near-sightedness)</h3>
<p>You can see near objects clearly, but distant objects look blurred. It often starts in school-age children and can increase until early adulthood.</p>
<ul>
  <li>Difficulty reading the board in class or road signs</li>
  <li>Squinting to see far</li>
  <li>Sitting very close to the TV</li>
</ul>

<h3>Hyperopia (far-sightedness)</h3>
<p>The eye has to work harder to focus, especially for close work. In higher degrees, both near and far vision may be blurred.</p>
<ul>
  <li>Eye strain or headache while reading</li>
  <li>Tired eyes after near work</li>
  <li>In children, a turning-in eye (squint) in some cases</li>
</ul>

<h3>Presbyopia (age-related near vision loss)</h3>
<p>A natural part of ageing that affects almost everyone after the age of 40. The natural lens inside the eye becomes less flexible, making close work harder.</p>
<ul>
  <li>Holding the phone or newspaper farther away to read</li>
  <li>Needing more light to read</li>
  <li>Eye strain during close work</li>
</ul>

<h3>Astigmatism</h3>
<p>The cornea (front surface of the eye) is curved unevenly, like a football instead of a round ball. Vision is stretched or blurred at all distances. It often occurs along with myopia or hyperopia.</p>
<ul>
  <li>Blurred or stretched-looking letters</li>
  <li>Headaches and eye strain</li>
  <li>Glare or streaks around lights at night</li>
</ul>'''

    q2_ans = '''<p>Children rarely complain of poor vision because they think everyone sees the way they do. Watch for:</p>
<ul>
  <li>Sitting too close to the TV or holding books very near</li>
  <li>Frequent eye rubbing, blinking or squinting</li>
  <li>Headaches or poor attention in class</li>
  <li>Tilting the head or closing one eye to see</li>
  <li>A falling school performance</li>
</ul>
<p class="font-semibold text-[#0A1E3F]">Uncorrected refractive errors in young children can lead to amblyopia (lazy eye). A simple eye test before school starts is strongly recommended.</p>'''
    card2 = make_question_card("Signs in Children: When to check your child's eyes?", q2_ans)

    management_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Management</h3>
<ul>
  <li><strong>Eyeglasses:</strong> The simplest, safest and most popular way to correct vision. Anti-glare and blue-light coatings can help during screen work.</li>
  <li><strong>Contact lenses:</strong> Good for active lifestyles, sports and cosmetic preference. Need proper cleaning and hygiene to prevent infection.</li>
  <li><strong>Refractive surgery:</strong> Procedures like LASIK, Contoura Vision, SMILE, PRK or ICL (implantable contact lens) can reduce or eliminate the need for glasses in adults with stable power.</li>
</ul>

<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Tips for Healthy Eyes</h3>
<ul>
  <li>Limit screen time for children and encourage outdoor play</li>
  <li>Read in good light</li>
  <li>Wear your glasses as prescribed</li>
  <li>Get your eyes checked once a year, and every 6 months for children with glasses</li>
</ul>
<p class="font-semibold text-[#0A1E3F]">Clear vision is just an eye test away. Book your eye check-up with us today.</p>'''

    return f"{card1}\n\n{types_html}\n\n{card2}\n\n{management_html}"

def build_refractive_surgery():
    q1_ans = '''<p>Refractive surgery corrects glasses power so you can see clearly without (or with much less dependence on) glasses or contact lenses. It treats:</p>
<ul>
  <li>Myopia (minus power, difficulty seeing far)</li>
  <li>Hyperopia (plus power)</li>
  <li>Astigmatism (cylindrical power)</li>
  <li>Presbyopia (reading glasses needed after 40)</li>
</ul>
<p>Most procedures take only a few minutes per eye, are done under numbing drops, and allow you to return to normal life within a few days.</p>'''
    card1 = make_question_card("What is Refractive Surgery?", q1_ans)

    types_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Types of Refractive Surgery</h3>

<h3>LASIK</h3>
<p>The most popular and trusted vision correction surgery. A thin flap is made on the cornea, and a laser reshapes the cornea underneath to correct your power. The flap is placed back and heals naturally, without stitches.</p>
<ul>
  <li>Corrects myopia, hyperopia and astigmatism</li>
  <li>Fast recovery: most people see clearly within 24 hours</li>
  <li>Almost painless</li>
</ul>

<h3>Contoura Vision (topography-guided LASIK)</h3>
<p>An advanced, personalised form of LASIK. The cornea's surface is mapped at thousands of points, and the laser treatment is customised to your eye's unique shape, much like a fingerprint.</p>
<ul>
  <li>Corrects power and smooths small irregularities of the cornea</li>
  <li>Sharper, high-quality vision for many patients</li>
  <li>Less glare and fewer haloes at night</li>
  <li>Well suited to people with astigmatism or irregular corneas</li>
</ul>

<h3>PRESBYOND (laser blended vision)</h3>
<p>A special laser treatment for people above 40 who need reading glasses. One eye is tuned mainly for distance and the other mainly for near, with a smooth "blended" zone of clear vision in between. The brain combines both eyes for clear vision at all distances.</p>
<ul>
  <li>Reduces dependence on reading glasses and bifocals</li>
  <li>Can also correct distance power at the same time</li>
  <li>A trial with contact lenses may be done first to check comfort</li>
</ul>

<h3>SMILE (keyhole laser surgery)</h3>
<p>A flapless laser procedure. A thin lens-shaped piece of corneal tissue is removed through a tiny 2–4 mm opening. Suitable for myopia and astigmatism, and may cause less dryness after surgery.</p>

<h3>PRK (surface laser)</h3>
<p>The laser works on the surface of the cornea without making a flap. A good option for thin corneas or people in contact sports and some uniformed services. Recovery is slower, taking a few days.</p>

<h3>ICL (implantable contact lens)</h3>
<p>A thin, soft lens placed inside the eye, in front of your natural lens. Ideal for very high power or thin corneas where laser is not suitable. It can be removed if ever needed.</p>'''

    q2_ans = '''<p><strong>You may be suitable if you:</strong></p>
<ul>
  <li>Are 18 years or older</li>
  <li>Have had stable glasses power for at least one year</li>
  <li>Have healthy eyes with no active infection or corneal disease</li>
  <li>Are not pregnant or breastfeeding</li>
</ul>
<p><strong>Pre-surgery evaluation:</strong> Before deciding, we do a detailed eye check-up, including corneal mapping (topography), corneal thickness, dry eye assessment and a retina check. Stop soft contact lenses for about 1 week (rigid lenses longer) before this test. These tests decide which procedure is safest and best for you. Not every eye is suitable for laser, and the right choice matters more than the brand name.</p>'''
    card2 = make_question_card("Are you a good candidate?", q2_ans)

    recovery_html = '''<h3 class="text-lg sm:text-xl font-heading font-bold text-[#0A1E3F] mt-7 mb-3 pb-1.5 border-b border-slate-100">Surgery Day and Recovery</h3>
<ul>
  <li>The procedure takes about 10–15 minutes for both eyes</li>
  <li>Numbing drops are used; no injections, no stitches</li>
  <li>You go home the same day</li>
  <li>Mild watering or irritation for a few hours is normal</li>
  <li>Most people return to work in 2–3 days (PRK takes longer)</li>
  <li>Use the prescribed eye drops and attend follow-up visits</li>
  <li>Avoid rubbing your eyes, swimming and eye make-up for a few weeks</li>
</ul>'''

    q3_ans = '''<ul>
  <li><strong>Is it painful?</strong> No. You may feel slight pressure for a few seconds.</li>
  <li><strong>Is the result permanent?</strong> The corrected power is permanent. Natural age changes such as presbyopia or cataract can still occur later in life.</li>
  <li><strong>Will I need glasses again?</strong> Most patients are free of distance glasses. Reading glasses may be needed after 40, unless you choose PRESBYOND.</li>
  <li><strong>Are there side effects?</strong> Temporary dry eye, glare or haloes at night can occur and usually settle within weeks to months.</li>
</ul>
<p class="font-semibold text-[#0A1E3F]">See the world clearly, without glasses. Book your free LASIK suitability check with us today.</p>'''
    card3 = make_question_card("Common Questions about Refractive Surgery", q3_ans)

    return f"{card1}\n\n{types_html}\n\n{card2}\n\n{recovery_html}\n\n{card3}"

def update_blogs():
    with open('src/data/blogs.json', 'r', encoding='utf-8') as f:
        blogs = json.load(f)

    for b in blogs:
        slug = b['slug']
        if 'computer-vision' in slug:
            b['body'] = build_cvs()
            print("Updated CVS")
        elif 'dry-eye' in slug:
            b['body'] = build_dry_eye()
            print("Updated Dry Eye")
        elif 'retina' in slug:
            b['body'] = build_retina()
            print("Updated Retina")
        elif 'glaucoma' in slug:
            b['body'] = build_glaucoma()
            print("Updated Glaucoma")
        elif 'cornea' in slug:
            b['body'] = build_cornea()
            print("Updated Cornea")
        elif 'refractive-errors' in slug:
            b['body'] = build_refractive_errors()
            print("Updated Refractive Errors")
        elif 'refractive-surgery' in slug:
            b['body'] = build_refractive_surgery()
            print("Updated Refractive Surgery")

    with open('src/data/blogs.json', 'w', encoding='utf-8') as f:
        json.dump(blogs, f, indent=2, ensure_ascii=False)
    print("All blogs successfully updated in src/data/blogs.json!")

if __name__ == '__main__':
    update_blogs()
