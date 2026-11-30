import json

# 1. Refractive Surgery: Freedom from Glasses
body_refractive_surgery = """<h2>What is refractive surgery?</h2>
<p>Refractive surgery corrects glasses power so you can see clearly without (or with much less dependence on) glasses or contact lenses. It treats:</p>
<ul>
  <li>Myopia (minus power, difficulty seeing far)</li>
  <li>Hyperopia (plus power)</li>
  <li>Astigmatism (cylindrical power)</li>
  <li>Presbyopia (reading glasses needed after 40)</li>
</ul>
<p>Most procedures take only a few minutes per eye, are done under numbing drops, and allow you to return to normal life within a few days.</p>

<h2>Types of refractive surgery</h2>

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
<p>A thin, soft lens placed inside the eye, in front of your natural lens. Ideal for very high power or thin corneas where laser is not suitable. It can be removed if ever needed.</p>

<h2>Are you a good candidate?</h2>
<p>You may be suitable if you:</p>
<ul>
  <li>Are 18 years or older</li>
  <li>Have had stable glasses power for at least one year</li>
  <li>Have healthy eyes with no active infection or corneal disease</li>
  <li>Are not pregnant or breastfeeding</li>
</ul>
<p><strong>Pre-surgery evaluation:</strong> Before deciding, we do a detailed eye check-up, including corneal mapping (topography), corneal thickness, dry eye assessment and a retina check. Stop soft contact lenses for about 1 week (rigid lenses longer) before this test. These tests decide which procedure is safest and best for you. Not every eye is suitable for laser, and the right choice matters more than the brand name.</p>

<h2>Surgery day and recovery</h2>
<ul>
  <li>The procedure takes about 10–15 minutes for both eyes</li>
  <li>Numbing drops are used; no injections, no stitches</li>
  <li>You go home the same day</li>
  <li>Mild watering or irritation for a few hours is normal</li>
  <li>Most people return to work in 2–3 days (PRK takes longer)</li>
  <li>Use the prescribed eye drops and attend follow-up visits</li>
  <li>Avoid rubbing your eyes, swimming and eye make-up for a few weeks</li>
</ul>

<h2>Common questions</h2>
<ul>
  <li><strong>Is it painful?</strong> No. You may feel slight pressure for a few seconds.</li>
  <li><strong>Is the result permanent?</strong> The corrected power is permanent. Natural age changes such as presbyopia or cataract can still occur later in life.</li>
  <li><strong>Will I need glasses again?</strong> Most patients are free of distance glasses. Reading glasses may be needed after 40, unless you choose PRESBYOND.</li>
  <li><strong>Are there side effects?</strong> Temporary dry eye, glare or haloes at night can occur and usually settle within weeks to months.</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <p class="font-bold text-sm sm:text-base">See the world clearly, without glasses. Book your free LASIK suitability check with us today.</p>
</div>"""

# 2. Retina and Retinal Diseases
body_retina = """<h2>What is the retina?</h2>
<p>The retina is the thin, light-sensitive layer at the back of the eye. It works like the film of a camera, capturing images and sending them to the brain. Its centre, the macula, gives us sharp vision for reading and recognising faces.</p>
<p>Many retinal diseases cause no pain, and some damage vision permanently if not treated in time. Early diagnosis and treatment can save sight.</p>

<h2>Symptoms of retinal problems</h2>
<ul>
  <li>Blurred or reduced vision</li>
  <li>Straight lines looking wavy or bent</li>
  <li>A dark or empty spot in the centre of vision</li>
  <li>Floaters: small dots, threads or cobwebs moving in your vision</li>
  <li>Difficulty seeing at night</li>
  <li>Colours looking faded</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F] mb-2">Get emergency care the same day if you notice:</h3>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>A sudden shower of new floaters</li>
    <li>Flashes of light</li>
    <li>A curtain or shadow covering part of your vision</li>
    <li>Sudden loss of vision in one eye</li>
  </ul>
  <p class="text-xs text-rose-900 font-semibold pt-2">These can be signs of a retinal detachment, which needs urgent treatment to save sight.</p>
</div>

<h2>Common retinal diseases</h2>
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

<h2>Treatment options</h2>
<p>The retina is examined with dilating drops, followed by scans such as OCT (a quick, painless scan of the retinal layers) and fundus photography or angiography when needed.</p>
<ul>
  <li><strong>Anti-VEGF injections:</strong> Medicines injected into the eye to stop leakage and abnormal blood vessels in diabetic retinopathy, AMD and vein occlusion. The procedure is quick and done under numbing drops.</li>
  <li><strong>Laser treatment:</strong> Seals leaking vessels, treats diabetic retinopathy and ROP, and seals retinal tears before they cause detachment.</li>
  <li><strong>Vitrectomy surgery:</strong> Advanced surgery to repair retinal detachment, macular holes, bleeding inside the eye and advanced diabetic eye disease.</li>
  <li><strong>Steroid implants and medicines:</strong> For swelling of the retina and inflammation (uveitis).</li>
  <li><strong>ROP screening and treatment:</strong> Timely eye checks for premature babies, with laser or injection when needed.</li>
  <li><strong>Control of diabetes, blood pressure and cholesterol:</strong> Essential to protect the retina along with eye treatment.</li>
</ul>
<p>Many retinal treatments need regular follow-up visits. Keeping these appointments is key to protecting your vision.</p>

<h2>Who should get a retina check-up?</h2>
<ul>
  <li>Everyone with diabetes, at least once a year</li>
  <li>People with high blood pressure</li>
  <li>Adults above 50 years of age</li>
  <li>People with high myopia (high minus power)</li>
  <li>Premature or low-birth-weight babies</li>
  <li>Anyone with a family history of retinal disease</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <p class="font-bold text-sm sm:text-base">Your retina cannot be seen in the mirror, but we can check it. Book your retina check-up with us today.</p>
</div>"""

# 3. Refractive Errors: Myopia, Hyperopia, Presbyopia and Astigmatism
body_refractive_errors = """<h2>What are refractive errors?</h2>
<p>For clear vision, light must focus exactly on the retina, the seeing layer at the back of the eye. When the eye's shape or lens does not focus light correctly, vision becomes blurred. This is called a refractive error, or needing "glasses power".</p>
<p>Refractive errors are the most common eye problem at all ages. They are easy to diagnose and can be corrected safely.</p>

<h2>Types of refractive errors</h2>

<h3>Myopia (near-sightedness)</h3>
<p>Near objects are clear, but distant objects look blurred. It usually starts in childhood and often increases during school years. Long screen time and little outdoor play raise the risk.</p>
<ul>
  <li>Difficulty reading the board in class or road signs</li>
  <li>Squinting to see far</li>
  <li>Sitting very close to the TV</li>
</ul>

<h3>Hyperopia (far-sightedness)</h3>
<p>Distant objects may be clear, but near objects look blurred. Young people can often focus through it, but this strains the eyes.</p>
<ul>
  <li>Eye strain or headache while reading</li>
  <li>Tired eyes after near work</li>
  <li>In children, a turning-in eye (squint) in some cases</li>
</ul>

<h3>Presbyopia (age-related near vision loss)</h3>
<p>After about 40 years of age, the eye's lens becomes less flexible. Reading small print becomes difficult. This is a natural part of ageing and happens to everyone.</p>
<ul>
  <li>Holding the phone or newspaper farther away to read</li>
  <li>Needing more light to read</li>
  <li>Eye strain during close work</li>
</ul>

<h3>Astigmatism</h3>
<p>The cornea is shaped more like a rugby ball than a football, so vision is blurred or distorted at all distances. It often occurs along with myopia or hyperopia.</p>
<ul>
  <li>Blurred or stretched-looking letters</li>
  <li>Headaches and eye strain</li>
  <li>Glare or streaks around lights at night</li>
</ul>

<h2>Signs in children</h2>
<p>Children rarely complain of poor vision. Watch for:</p>
<ul>
  <li>Sitting too close to the TV or holding books very near</li>
  <li>Frequent eye rubbing, blinking or squinting</li>
  <li>Headaches or poor attention in class</li>
  <li>Tilting the head or closing one eye to see</li>
  <li>A falling school performance</li>
</ul>
<p>Uncorrected power in childhood can cause a lazy eye (amblyopia), which may become permanent if not treated early. Every child should have an eye check-up before starting school.</p>

<h2>Management</h2>
<p>Your eye doctor will check your power with a simple, painless eye test and suggest the best option for your age and lifestyle.</p>
<ul>
  <li><strong>Glasses:</strong> The simplest and safest correction for all ages. Reading glasses or progressive lenses help with presbyopia.</li>
  <li><strong>Contact lenses:</strong> A good option for sports or for people who prefer not to wear glasses. They need careful cleaning and regular check-ups.</li>
  <li><strong>Myopia control in children:</strong> Low-dose atropine eye drops, special myopia-control glasses or contact lenses, and at least 2 hours of outdoor play daily can slow the increase in power.</li>
  <li><strong>LASIK and other laser surgery (PRK, SMILE):</strong> Reshapes the cornea to remove or reduce glasses power. Suitable for adults above 18 years with stable power and a healthy cornea.</li>
  <li><strong>ICL (implantable contact lens):</strong> A lens placed inside the eye for high power or a thin cornea, where laser is not suitable.</li>
  <li><strong>Lens surgery:</strong> For older patients, especially with cataract, a lens implant can correct distance and, with special lenses, near vision too.</li>
</ul>
<p>Not everyone is suitable for laser surgery. A detailed eye evaluation will tell you which option is safe for you.</p>

<h2>Tips for healthy eyes</h2>
<ul>
  <li>Follow the 20-20-20 rule: every 20 minutes of screen time, look at something 20 feet away for 20 seconds</li>
  <li>Limit screen time for children and encourage outdoor play</li>
  <li>Read in good light</li>
  <li>Wear your glasses as prescribed</li>
  <li>Get your eyes checked once a year, and every 6 months for children with glasses</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <p class="font-bold text-sm sm:text-base">Clear vision is just an eye test away. Book your eye check-up with us today.</p>
</div>"""

# 4. Glaucoma: Symptoms, Types and Complications
body_glaucoma = """<h2>What is glaucoma?</h2>
<p>Glaucoma is an eye disease that slowly damages the optic nerve, which connects the eye to the brain. It is often caused by high pressure inside the eye.</p>
<p>It is called the "silent thief of sight" because it usually causes no pain and no early signs. Vision lost to glaucoma cannot be brought back, but early treatment can save the sight you have.</p>

<h2>Symptoms</h2>
<p>Early glaucoma usually has no symptoms. Only an eye check-up can find it.</p>
<p>As it progresses, you may notice:</p>
<ul>
  <li>Slowly losing side vision</li>
  <li>Bumping into things or missing steps</li>
  <li>Trouble seeing in dim light</li>
  <li>Seeing only straight ahead ("tunnel vision") in late stages</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F] mb-2">Get emergency care the same day if you have:</h3>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Sudden, severe eye pain and a red eye</li>
    <li>Sudden blurred vision</li>
    <li>Coloured rings (haloes) around lights</li>
    <li>Headache with nausea or vomiting</li>
  </ul>
  <p class="text-xs text-rose-900 font-semibold pt-2">In babies and children, watch for: large or cloudy eyes, constant watering, and discomfort in bright light.</p>
</div>

<h2>Types of glaucoma</h2>
<ul>
  <li><strong>Open-angle glaucoma:</strong> The most common type. It develops slowly, without pain or warning.</li>
  <li><strong>Angle-closure glaucoma:</strong> The eye's drainage gets blocked. It can be sudden and painful, or slow and silent. It is common in India.</li>
  <li><strong>Normal-tension glaucoma:</strong> Nerve damage happens even though eye pressure is normal.</li>
  <li><strong>Secondary glaucoma:</strong> Caused by something else, such as steroid medicines, an eye injury, diabetes or eye inflammation.</li>
  <li><strong>Childhood glaucoma:</strong> Present at birth or in early childhood.</li>
</ul>

<h2>What happens if glaucoma is ignored?</h2>
<ul>
  <li>Side vision keeps shrinking</li>
  <li>Permanent blindness in one or both eyes</li>
  <li>Falls and accidents due to poor side vision</li>
  <li>Difficulty driving, reading and doing daily tasks on your own</li>
  <li>In some types, a painful eye</li>
  <li>In children, lifelong weak vision</li>
</ul>
<p>With regular eye drops, laser or surgery when needed, and timely follow-ups, most people keep good vision for life. Never stop your glaucoma drops without asking your doctor.</p>

<h2>Who should get checked?</h2>
<p>Get a glaucoma check-up if you:</p>
<ul>
  <li>Are above 40 years of age</li>
  <li>Have a family member with glaucoma</li>
  <li>Have diabetes or high blood pressure</li>
  <li>Wear high-power glasses</li>
  <li>Use steroid medicines (drops, tablets, creams or inhalers)</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <p class="font-bold text-sm sm:text-base">Early detection is the best protection for your eyes. Book your eye check-up with us today.</p>
</div>"""

# 5. Dry Eye, Lazy Eye and Red Eye
body_dry_lazy_red = """<h2>Dry eye</h2>
<p>Dry eye happens when the eyes do not make enough tears, or the tears dry up too quickly. It is very common, especially with long screen use.</p>

<h3>Symptoms</h3>
<ul>
  <li>Burning, stinging or itching</li>
  <li>A gritty, sandy feeling in the eyes</li>
  <li>Redness and tired eyes</li>
  <li>Blurred vision that clears on blinking</li>
  <li>Watering (the eye's reaction to dryness)</li>
</ul>
<p><strong>Common causes:</strong> long hours on phones and computers, air conditioning, ageing, contact lens use, diabetes, thyroid problems, some medicines and certain joint diseases.</p>

<h3>Treatment</h3>
<ul>
  <li>Lubricating eye drops (artificial tears) and gels</li>
  <li>Warm compresses and eyelid cleaning</li>
  <li>Medicines to reduce inflammation of the eye surface</li>
  <li>Punctal plugs to keep tears in the eye longer</li>
  <li>Screen breaks and the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds</li>
</ul>

<h2>Lazy eye (amblyopia)</h2>
<p>Lazy eye is reduced vision in one eye (sometimes both) because the eye and brain did not learn to work together in early childhood. The eye itself often looks normal.</p>

<h3>Common causes</h3>
<ul>
  <li>Unequal or high glasses power between the two eyes</li>
  <li>Squint (a turned eye)</li>
  <li>Anything blocking vision in childhood, such as a cataract or droopy eyelid</li>
</ul>

<h3>Signs to watch for in children</h3>
<ul>
  <li>One eye turning in or out</li>
  <li>Closing one eye or tilting the head to see</li>
  <li>Poor depth judgement, or bumping into things</li>
  <li>Often no signs at all, which is why eye check-ups are important</li>
</ul>

<h3>Treatment</h3>
<ul>
  <li>Correct glasses, worn all the time</li>
  <li>Patching the good eye for some hours a day to make the weaker eye work</li>
  <li>Atropine eye drops to blur the good eye, as an alternative to patching</li>
  <li>Vision exercises when advised</li>
  <li>Squint or cataract surgery when needed</li>
</ul>
<p>Treatment works best before 7–8 years of age. Every child should have an eye check-up before starting school.</p>

<h2>Red eye</h2>
<p>A red eye is a common problem. Most causes are mild, but some can threaten vision.</p>

<h3>Common causes</h3>
<ul>
  <li><strong>Conjunctivitis (eye flu):</strong> Redness, sticky discharge and watering; viral or bacterial types spread easily</li>
  <li><strong>Allergy:</strong> Itching, watering and redness, often seasonal</li>
  <li><strong>Dry eye:</strong> Burning and grittiness</li>
  <li><strong>Blood spot (subconjunctival haemorrhage):</strong> A painless bright red patch, often after coughing or straining; usually clears on its own in 1–2 weeks</li>
  <li><strong>Serious causes:</strong> Corneal ulcer, eye injury, uveitis (inflammation inside the eye) and acute glaucoma</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F] mb-2">Warning signs: see an eye doctor the same day if the red eye comes with:</h3>
  <ul class="text-xs sm:text-sm text-slate-800 space-y-1.5 list-disc pl-5">
    <li>Pain or a white spot on the black part of the eye</li>
    <li>Blurred vision</li>
    <li>Sensitivity to light</li>
    <li>An injury or a chemical splash (wash the eye with plenty of clean water first)</li>
  </ul>
</div>

<p>Treatment depends on the cause: lubricating drops, anti-allergy drops, antibiotic drops for infection, or specific treatment for serious conditions.</p>
<p><strong>Avoid self-medication.</strong> Steroid drops bought over the counter can cause glaucoma, cataract and severe infection.</p>

<h2>Take care of your eyes</h2>
<ul>
  <li>Wash hands often and do not share towels or eye drops during eye flu</li>
  <li>Do not rub your eyes</li>
  <li>Take regular screen breaks</li>
  <li>Get children's eyes checked early and regularly</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <p class="font-bold text-sm sm:text-base">Most eye problems are easily treated when seen early. Book your eye check-up with us today.</p>
</div>"""

# 6. Cornea and Corneal Disorders
body_cornea = """<h2>What is the cornea?</h2>
<p>The cornea is the clear, dome-shaped window at the front of the eye. It protects the eye and helps focus light so you can see clearly.</p>
<p>When the cornea gets infected, injured, scarred or loses its shape, vision becomes blurred. Most corneal problems can be treated well if seen early.</p>

<h2>Symptoms of corneal problems</h2>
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
    <li>An eye injury</li>
    <li>A white spot with pain and redness</li>
    <li>Sudden vision loss</li>
  </ul>
  <p class="text-xs text-rose-900 font-semibold pt-2">Corneal infections can worsen within hours.</p>
</div>

<h2>Common corneal conditions</h2>
<ul>
  <li><strong>Corneal ulcer (keratitis):</strong> An infection of the cornea by bacteria, fungus or virus. Often follows an injury from a leaf, crop, dust or stone, or improper contact lens use. It is serious and needs urgent treatment.</li>
  <li><strong>Corneal injury and foreign body:</strong> Scratches or particles stuck in the eye from dust, metal or plants.</li>
  <li><strong>Dry eye:</strong> Too few or poor-quality tears, causing burning, grittiness and tired eyes.</li>
  <li><strong>Keratoconus:</strong> The cornea thins and bulges into a cone shape, usually in teenagers and young adults. Vision blurs, and glasses prescriptions keep changing. Frequent eye rubbing and allergies increase the risk.</li>
  <li><strong>Corneal scar (opacity):</strong> A white patch left after an infection or injury, which can block vision.</li>
  <li><strong>Corneal swelling (Fuchs' dystrophy, corneal oedema):</strong> The cornea becomes cloudy, with blurred vision that is often worse in the morning. Can occur in older people or after eye surgery.</li>
  <li><strong>Pterygium:</strong> A fleshy growth from the white of the eye onto the cornea, linked to sun, dust and wind exposure.</li>
</ul>

<h2>Treatment available</h2>
<ul>
  <li><strong>Medicines:</strong> Antibiotic, antifungal or antiviral eye drops for infections, and lubricating drops for dry eye.</li>
  <li><strong>Foreign body removal:</strong> Quick, painless removal in the clinic.</li>
  <li><strong>Bandage contact lens:</strong> A soft lens that protects and heals the cornea after injury.</li>
  <li><strong>Corneal cross-linking (C3R):</strong> A procedure using special vitamin drops and UV light to strengthen the cornea and stop keratoconus from getting worse.</li>
  <li><strong>Special contact lenses:</strong> Rigid or scleral lenses to give clear vision in keratoconus and irregular corneas.</li>
  <li><strong>Pterygium surgery:</strong> Removal of the growth, usually with a tissue graft to prevent it coming back.</li>
  <li><strong>Corneal transplant (keratoplasty):</strong> A damaged or scarred cornea is replaced with a healthy donor cornea. Modern partial transplants (DALK, DSEK, DMEK) replace only the affected layer for faster recovery.</li>
</ul>
<p>Do not use steroid or home-remedy eye drops without a doctor's advice. They can make corneal infections much worse.</p>

<h2>Protect your cornea</h2>
<ul>
  <li>Wear protective glasses while farming, at work, or riding a two-wheeler</li>
  <li>Do not rub your eyes</li>
  <li>Clean and use contact lenses only as advised, and never sleep in them</li>
  <li>Get any eye injury checked the same day</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <p class="font-bold text-sm sm:text-base">Early treatment saves sight. Book your eye check-up with us today.</p>
</div>"""

# 7. Computer Vision Syndrome (Digital Eye Strain)
body_cvs = """<h2>What is computer vision syndrome?</h2>
<p>Computer vision syndrome, also called digital eye strain, is a group of eye and body complaints caused by long hours on computers, laptops, phones and tablets.</p>
<p>It affects people of all ages: office workers, students, gamers and children in online classes. The good news: it is easy to prevent and treat.</p>

<h2>Symptoms</h2>
<ul>
  <li>Tired, aching or heavy eyes</li>
  <li>Dry, burning or itchy eyes</li>
  <li>Redness and watering</li>
  <li>Blurred vision, especially when looking up from the screen</li>
  <li>Headache</li>
  <li>Neck, shoulder and back pain</li>
  <li>Difficulty focusing after long screen use</li>
</ul>

<h2>Why does it happen?</h2>
<ul>
  <li>We blink less while looking at screens, so the eyes dry out</li>
  <li>The eyes focus at a fixed near distance for long periods without rest</li>
  <li>Glare, poor lighting, or a screen that is too bright or too close</li>
  <li>Poor sitting posture</li>
  <li>Uncorrected glasses power, or wrong glasses for screen work</li>
</ul>

<h2>Prevention: simple screen habits</h2>
<ul>
  <li><strong>Follow the 20-20-20 rule:</strong> every 20 minutes of screen time, look at something 20 feet away for 20 seconds</li>
  <li>Blink often, fully and consciously</li>
  <li>Keep the screen an arm's length away, with its top at or slightly below eye level</li>
  <li>Match screen brightness to the room and reduce glare from windows and lights</li>
  <li>Increase text size instead of leaning closer</li>
  <li>Sit upright with feet flat and back supported</li>
  <li>Take a short walk or stretch every hour</li>
  <li>Avoid screens in a dark room and for an hour before sleep</li>
  <li>For children: limit recreational screen time and encourage outdoor play</li>
</ul>

<h2>Treatment</h2>
<ul>
  <li>Lubricating eye drops for dry, tired eyes</li>
  <li>Correct glasses, including glasses designed for computer distance when needed</li>
  <li>Anti-reflective coating on glasses to reduce glare</li>
  <li>Treatment of any focusing or eye-alignment problems</li>
</ul>

<h2>When to see an eye doctor</h2>
<p>See an eye doctor if your symptoms do not improve with screen breaks, if you have frequent headaches, or if your vision stays blurred. A simple eye check-up can find the cause and the right solution.</p>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-amber-50/70 border border-[#C59B27]/40 text-[#0A1E3F] not-prose">
  <p class="font-bold text-sm sm:text-base">Protect your eyes in the digital age. Book your eye check-up with us today.</p>
</div>"""

# Load blogs.json
with open('src/data/blogs.json', 'r', encoding='utf-8') as f:
    blogs = json.load(f)

# Update exactly according to slug
for b in blogs:
    slug = b.get('slug')
    if slug == 'refractive-surgery-freedom-from-glasses-lasik-smile-icl':
        b['body'] = body_refractive_surgery
        b['title'] = 'Refractive Surgery: Freedom from Glasses'
        b['excerpt'] = 'Refractive surgery corrects glasses power so you can see clearly without (or with much less dependence on) glasses or contact lenses.'
    elif slug == 'retina-and-retinal-diseases-symptoms-emergency-care-treatments':
        b['body'] = body_retina
        b['title'] = 'Retina and Retinal Diseases'
        b['excerpt'] = 'The retina is the thin, light-sensitive layer at the back of the eye. Many retinal diseases cause no pain, and early diagnosis can save sight.'
    elif slug == 'refractive-errors-myopia-hyperopia-presbyopia-astigmatism':
        b['body'] = body_refractive_errors
        b['title'] = 'Refractive Errors: Myopia, Hyperopia, Presbyopia and Astigmatism'
        b['excerpt'] = 'Refractive errors are the most common eye problem at all ages. They are easy to diagnose and can be corrected safely.'
    elif slug == 'glaucoma-symptoms-types-and-complications':
        b['body'] = body_glaucoma
        b['title'] = 'Glaucoma: Symptoms, Types and Complications'
        b['excerpt'] = 'Glaucoma is an eye disease that slowly damages the optic nerve. It is called the silent thief of sight because it usually causes no pain.'
    elif slug == 'dry-eye-lazy-eye-and-red-eye-guide':
        b['body'] = body_dry_lazy_red
        b['title'] = 'Dry Eye, Lazy Eye and Red Eye'
        b['excerpt'] = 'A practical patient guide to common eye conditions: dry eye, lazy eye (amblyopia), and red eye causes and treatment.'
    elif slug == 'cornea-and-corneal-disorders-conditions-and-treatment':
        b['body'] = body_cornea
        b['title'] = 'Cornea and Corneal Disorders'
        b['excerpt'] = 'The cornea is the clear, dome-shaped window at the front of the eye. Most corneal problems can be treated well if seen early.'
    elif slug == 'computer-vision-syndrome-digital-eye-strain-prevention':
        b['body'] = body_cvs
        b['title'] = 'Computer Vision Syndrome (Digital Eye Strain)'
        b['excerpt'] = 'Computer vision syndrome is a group of eye and body complaints caused by long hours on screens. It is easy to prevent and treat.'

with open('src/data/blogs.json', 'w', encoding='utf-8') as f:
    json.dump(blogs, f, indent=2, ensure_ascii=False)

print('Successfully updated blogs.json with EXACT document text and titles!')
