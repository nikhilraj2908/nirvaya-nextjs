import json

# 1. Retina and Retinal Diseases
body_retina = """<blockquote><p><em>"The retina is the light-sensitive camera film of your eye. Because many retinal conditions develop without pain, early clinical detection is the single most critical factor in saving and preserving your sight."</em></p><p>— <strong>Dr. Sandhya Gaur</strong>, Senior Vitreoretinal Consultant & Surgeon (MD AIIMS)</p></blockquote>

<h2>What is the Retina and How Does It Work?</h2>
<p>The <strong>retina</strong> is the thin, light-sensitive layer of neural tissue lining the back of the eye. It functions much like the digital sensor or film of a camera, capturing optical images and converting them into electrical nerve impulses that are sent to the brain via the optic nerve.</p>
<p>At the center of the retina lies the <strong>macula</strong>, a specialized area responsible for your sharp, detailed, and central vision. It allows you to read small print, thread a needle, recognise faces, and perceive vivid colours. The surrounding peripheral retina provides wide-angle side vision, helping you navigate surroundings and detect motion.</p>
<p>Many serious retinal diseases develop silently without any pain. If left untreated, they can cause irreversible vision loss. Early diagnosis and timely clinical treatment are essential to protect your sight.</p>

<h2>Common Symptoms of Retinal Problems</h2>
<p>Because the retina has no pain receptors, retinal problems manifest as changes in how you see. Pay close attention to these early warning signs:</p>
<ul>
  <li><strong>Blurred or reduced vision:</strong> Difficulty reading or seeing fine details clearly, even with updated glasses.</li>
  <li><strong>Distorted vision (Metamorphopsia):</strong> Straight lines (like door frames, window blinds, or bathroom tiles) appearing wavy, bent, or distorted.</li>
  <li><strong>Central dark spot (Scotoma):</strong> A dark, grey, or empty blind spot right in the centre of your visual field.</li>
  <li><strong>Floaters:</strong> Small dots, dark spots, threads, or cobweb-like strands drifting across your vision.</li>
  <li><strong>Night vision difficulty:</strong> Struggling to see in dim lighting or taking a long time to adjust when entering dark rooms.</li>
  <li><strong>Faded colors:</strong> Colours appearing dull, washed out, or less vibrant than before.</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <div class="flex items-start gap-3.5">
    <div class="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-800 flex items-center justify-center shrink-0 font-bold text-lg">🚨</div>
    <div class="space-y-2 flex-1">
      <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F]">Emergency Warning Signs: Seek Immediate Same-Day Care</h3>
      <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
        If you experience any of the following symptoms, visit an eye hospital or vitreoretinal specialist immediately:
      </p>
      <ul class="text-xs sm:text-sm text-slate-800 space-y-1 list-disc pl-5">
        <li>A sudden shower of new floaters appearing out of nowhere</li>
        <li>Sudden flashes of light (like lightning streaks or camera flashes) in one eye</li>
        <li>A dark shadow or curtain gradually pulling across your visual field</li>
        <li>Sudden, painless loss of vision in one eye</li>
      </ul>
      <p class="text-xs text-rose-900 font-semibold pt-1">
        These are cardinal signs of a retinal tear or detachment, where time is literally sight. Prompt surgical repair saves vision.
      </p>
    </div>
  </div>
</div>

<h2>Common Retinal Diseases Explained</h2>
<p>Our retina clinic provides specialized evaluation and management for the full spectrum of vitreoretinal disorders:</p>

<h3>1. Diabetic Retinopathy</h3>
<p>Elevated blood sugar levels gradually damage the microscopic blood vessels supplying the retina. In early stages (non-proliferative), vessels weaken, swell, and leak fluid or blood into the retina (diabetic macular edema). In advanced stages (proliferative), fragile new blood vessels sprout and bleed into the vitreous gel, creating internal scarring that can pull the retina off (tractional detachment). <strong>Every person with diabetes must have a dilated retina check-up at least once a year.</strong></p>

<h3>2. Age-Related Macular Degeneration (AMD)</h3>
<p>AMD affects the central macula, typically in adults aged 50 and older. It occurs in two primary forms: <strong>Dry AMD</strong> (gradual thinning of macular cells with small yellow deposits called drusen) and <strong>Wet AMD</strong> (abnormal, leaky blood vessels growing under the retina that cause rapid central vision distortion). Modern anti-VEGF injections can halt bleeding and preserve reading sight in wet AMD.</p>

<h3>3. Retinal Detachment & Retinal Tears</h3>
<p>Occurs when the retina peels away from the underlying retinal pigment epithelium and blood supply. It is a critical surgical emergency. Without prompt surgical reattachment, the detached retinal cells starve of oxygen and permanently lose function.</p>

<h3>4. Retinal Vein Occlusion (CRVO / BRVO)</h3>
<p>Often referred to as an "eye stroke", this occurs when a vein draining blood from the retina becomes blocked by a clot. It causes sudden, painless blurring and bleeding in the retina. It is strongly linked to high blood pressure, diabetes, cardiovascular disease, and elevated cholesterol.</p>

<h3>5. Retinopathy of Prematurity (ROP)</h3>
<p>Abnormal retinal vessel development affecting premature infants (born before 34 weeks or weighing under 1750 grams). If screened and treated timely with laser or anti-VEGF injections, normal vision development is preserved; if missed, it can cause total childhood blindness.</p>

<h3>6. Macular Hole & Epiretinal Membrane (Macular Pucker)</h3>
<p>A macular hole is a tiny anatomical opening in the central fovea that creates a blind spot in central vision. An epiretinal membrane is a thin layer of scar tissue wrinkling over the macula like cellophane. Both conditions can be repaired microsurgically with sutureless vitrectomy.</p>

<h3>7. Retinitis Pigmentosa</h3>
<p>A group of rare, inherited genetic conditions that cause gradual breakdown of retinal cells, beginning with night blindness in childhood and slowly narrowing the visual field into tunnel vision.</p>

<h3>8. Uveitis & Ocular Inflammation</h3>
<p>Internal inflammation of the eye's vascular uveal tract that can involve the retina and choroid, causing pain, redness, severe floaters, light sensitivity, and hazy vision. Requires precise immunosuppressive management.</p>

<h2>Modern Diagnostic and Treatment Options</h2>
<p>At Nirvaya Eyecare Centre, your retina is examined through dilated pupils using indirect ophthalmoscopy and advanced diagnostic imaging:</p>
<ul>
  <li><strong>Optical Coherence Tomography (OCT):</strong> A painless, high-resolution optical scan that visualizes all 10 retinal layers down to single-micron detail, measuring macular swelling with microscopic precision.</li>
  <li><strong>Fundus Photography & Angiography:</strong> High-definition widefield imaging to document vascular leakage and retinal circulation.</li>
  <li><strong>Anti-VEGF Pharmacotherapy:</strong> Targeted microscopic injections of medications (such as Ranibizumab, Aflibercept, or Biosimilars) into the vitreous under numbing drops to stop leakage, resolve macular edema, and regress abnormal blood vessels with virtually zero discomfort.</li>
  <li><strong>Retinal Laser Photocoagulation:</strong> Precision outpatient laser to seal leaking vessels, treat proliferative diabetic retinopathy, and barrigate retinal tears to prevent full detachment.</li>
  <li><strong>25G / 27G Micro-Incision Vitrectomy Surgery (MIVS):</strong> Sutureless, minimally invasive surgery using instruments thinner than an injection needle. Performed in a Class 100 HEPA cleanroom OT for retinal detachment repair, macular hole peeling, and non-clearing vitreous hemorrhages.</li>
</ul>

<h2>Who Should Get a Regular Retina Check-up?</h2>
<p>Because retinal damage is often painless and irreversible, regular clinical screening is strongly recommended for:</p>
<ul>
  <li>All individuals living with Type 1 or Type 2 diabetes (annually, or more often if retinopathy is present)</li>
  <li>Anyone with chronic hypertension (high blood pressure) or high cholesterol</li>
  <li>Adults aged 50 and above (for early AMD and glaucoma screening)</li>
  <li>People with moderate to high myopia (high minus glasses power, which stretches the retina and raises tear risk)</li>
  <li>Premature or low-birth-weight newborns (mandatory bedside ROP screening)</li>
  <li>Anyone with a family history of retinal disorders or past direct eye trauma</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 not-prose">
  <h4 class="font-bold text-[#0A1E3F] text-sm sm:text-base mb-1.5">Doctor's Advice for Lifelong Healthy Retinas</h4>
  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
    Your retina cannot be evaluated in a mirror or diagnosed through a routine spectacle power test. A comprehensive dilated retinal examination by a qualified vitreoretinal specialist is the only way to detect silent tears, micro-aneurysms, and macular changes early. Protect your vision before symptoms start.
  </p>
</div>"""

# 2. Refractive Errors
body_refractive_errors = """<blockquote><p><em>"Clear vision depends on light focusing precisely onto your retina. Refractive errors are not eye diseases—they are optical mismatches that can be diagnosed easily and corrected safely."</em></p><p>— <strong>Dr. Sandhya Gaur</strong>, Consultant Ophthalmologist (MD AIIMS)</p></blockquote>

<h2>How the Eye Focuses Light: What is a Refractive Error?</h2>
<p>For your eyes to see clearly, light rays pass through the clear front window (the <strong>cornea</strong>) and the internal natural <strong>crystalline lens</strong>. Together, these two structures bend (refract) light so that it converges into a sharp focal point directly on the <strong>retina</strong> at the back of the eye.</p>
<p>When the physical shape, axial length, or curvature of the cornea and lens does not focus light exactly on the retina, images appear blurred, hazy, or distorted. This optical imperfection is known as a <strong>refractive error</strong>, commonly called needing "glasses power".</p>
<p>Refractive errors are the single most common vision complaint in children and adults worldwide. Fortunately, they are easily diagnosed through an objective refraction exam and can be completely corrected.</p>

<h2>The Four Common Types of Refractive Errors</h2>

<h3>1. Myopia (Near-Sightedness / Minus Power)</h3>
<p>In myopia, near objects (such as reading a book or smartphone) can be seen clearly, but distant objects (such as classroom blackboards, TV screens, or street signs) appear blurred and out of focus. This occurs because the eyeball is slightly too long from front to back, or the cornea has excessive curvature, causing light to focus <em>in front of</em> the retina rather than on it.</p>
<p>Myopia typically begins in school-aged children and often progresses during growth spurts. Today, prolonged near work, high screen exposure, and lack of natural outdoor play significantly accelerate myopia progression in children and teenagers.</p>

<h3>2. Hyperopia (Far-Sightedness / Plus Power)</h3>
<p>In hyperopia, distance vision is typically clearer than near vision, although in moderate to high degrees of hyperopia, objects at all distances can be blurred. It happens when the eyeball is shorter than average or the cornea is relatively flat, causing light to focus <em>behind</em> the retina.</p>
<p>Young children with mild hyperopia can often compensate by contracting their internal focusing muscles (accommodation), but this causes constant eye strain, frontal headaches, and fatigue after reading. In severe cases in children, uncorrected hyperopia can trigger inward eye crossing (accommodative squint) or amblyopia (lazy eye).</p>

<h3>3. Astigmatism (Cylindrical Power)</h3>
<p>Instead of the cornea having a smooth, spherical curve like a round football, an eye with astigmatism has an oblong, uneven curve shaped like a rugby ball or the back of a spoon. Because light is refracted unequally across different meridians, it creates multiple focal points, leading to stretched, distorted, or shadowed vision at both near and far distances.</p>
<p>Astigmatism commonly occurs alongside myopia or hyperopia. Key signs include ghosting around letters, eye strain in low light, and distinct glare or starburst haloes around headlights when driving at night.</p>

<h3>4. Presbyopia (Age-Related Reading Vision Changes)</h3>
<p>Presbyopia is a completely normal, physiological part of the natural aging process that begins around age 40. Inside the eye, the flexible crystalline lens gradually loses its natural elasticity and becomes stiffer. As a result, the eye can no longer easily adjust its focus for close tasks.</p>
<p>You may find yourself unconsciously holding books, menus, or mobile phones farther away at arm's length to read clearly, or needing brighter light. Presbyopia is not an illness; it eventually affects every human being and is easily corrected with reading glasses, bifocals, progressives, or PRESBYOND laser blended vision.</p>

<h2>Common Signs and Symptoms Across All Ages</h2>
<p>If you or your family members experience any of the following symptoms, it is time for an accurate vision check-up:</p>
<ul>
  <li>Constant squinting, partially closing eyelids, or frowning to see distant signs</li>
  <li>Frequent frontal headaches, brow ache, or tension after reading or computer work</li>
  <li>Tired, heavy, or burning eyes by late afternoon</li>
  <li>Holding reading material uncomfortably close or unusually far away</li>
  <li>Difficulty reading road signs, street names, or vehicle number plates while driving</li>
  <li>Glare, haloes, or starbursts around bright lights at night</li>
  <li>In school children: falling school grades, sitting excessively close to the television, blinking repeatedly, or avoiding reading activities</li>
</ul>

<h2>Vision Correction & Treatment Options</h2>
<p>Depending on your age, lifestyle, corneal health, and personal preference, refractive errors can be corrected through several proven methods:</p>
<ul>
  <li><strong>Prescription Eyeglasses:</strong> The safest, most versatile, and non-invasive solution. Today's high-index digital lenses provide crisp optical correction with anti-reflective, blue-cut, and UV-protective coatings.</li>
  <li><strong>Contact Lenses:</strong> Soft daily/monthly disposable or rigid gas-permeable lenses placed directly on the tear film. Ideal for sports and active lifestyles, but require rigorous hand hygiene and must never be worn while sleeping or swimming.</li>
  <li><strong>Refractive Laser & Surgical Procedures:</strong> For healthy adults aged 18 and older with stable glasses power, modern procedures—such as Blade-Free LASIK, Contoura Vision, SMILE, PRK, or Implantable Collamer Lenses (ICL)—can permanently reshape the cornea or augment the optical system for complete freedom from glasses.</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 not-prose">
  <h4 class="font-bold text-[#0A1E3F] text-sm sm:text-base mb-1.5">Special Care for Children: Controlling Progressive Myopia</h4>
  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
    Childhood myopia is rising rapidly. Clinical studies show that children who spend at least <strong>90 to 120 minutes outdoors daily in natural sunlight</strong> have significantly slower myopia progression. Ensure your child has a dilated eye examination before starting primary school, follow the 20-20-20 rule during screen study, and discuss specialized myopia control lenses or low-dose atropine drops with your ophthalmologist if their glasses number is increasing rapidly.
  </p>
</div>"""

# 3. Glaucoma
body_glaucoma = """<blockquote><p><em>"Glaucoma is rightly called the silent thief of sight. Because it steals peripheral vision gradually without pain, early routine screening after age 40 is the only way to detect and stop it before permanent damage occurs."</em></p><p>— <strong>Dr. Sandhya Gaur</strong>, Consultant Ophthalmologist (MD AIIMS)</p></blockquote>

<h2>What is Glaucoma? (The Silent Thief of Sight)</h2>
<p><strong>Glaucoma</strong> is a group of progressive eye conditions that damage the <strong>optic nerve</strong>—the vital biological cable containing over one million tiny nerve fibers that connects the eye to the brain. In most cases, this damage is driven by an unhealthy elevation of fluid pressure inside the eye (intraocular pressure, or IOP).</p>
<p>Glaucoma is called the <em>"silent thief of sight"</em> because in its most common form, it produces zero pain, zero redness, and no noticeable early warning signs. It slowly erodes peripheral side vision first, while central vision remains completely normal until the final stages. <strong>Vision lost to glaucoma cannot be restored; however, early clinical detection and pressure-lowering treatment can successfully safeguard your remaining sight for life.</strong></p>

<h2>Recognizing the Symptoms of Glaucoma</h2>
<p>In the vast majority of patients, early and moderate glaucoma is completely asymptomatic. It can only be discovered during an objective eye examination.</p>
<p>As the disease slowly progresses over months or years, patients may begin to notice:</p>
<ul>
  <li>Gradual loss of peripheral (side) vision, as if looking through an increasingly narrow tube</li>
  <li>Frequently bumping into door frames, low furniture, or missing bottom steps on stairs</li>
  <li>Difficulty adapting when moving from bright outdoor sunlight into dim indoor lighting</li>
  <li>In advanced stages: "tunnel vision", where only a small central island of vision remains</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <div class="flex items-start gap-3.5">
    <div class="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-800 flex items-center justify-center shrink-0 font-bold text-lg">🚨</div>
    <div class="space-y-2 flex-1">
      <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F]">Acute Angle-Closure Glaucoma: An Emergency</h3>
      <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
        Unlike chronic glaucoma, acute angle-closure occurs when the internal drainage angle suddenly blocks completely, causing eye pressure to spike dangerously within minutes. <strong>Seek immediate same-day emergency ophthalmic care if you experience:</strong>
      </p>
      <ul class="text-xs sm:text-sm text-slate-800 space-y-1 list-disc pl-5">
        <li>Sudden, excruciating, deep eye pain accompanied by severe redness</li>
        <li>Rapid blurring or fogginess of vision</li>
        <li>Seeing rainbow-coloured circles (haloes) around lights</li>
        <li>Severe one-sided headache accompanied by nausea or vomiting</li>
      </ul>
      <p class="text-xs text-rose-900 font-semibold pt-1">
        In infants and young children, warning signs include unusually large or cloudy-looking eyes, persistent watering, and extreme aversion to daylight.
      </p>
    </div>
  </div>
</div>

<h2>The Main Types of Glaucoma</h2>
<p>Glaucoma is classified into several distinct clinical categories:</p>

<h3>1. Primary Open-Angle Glaucoma (POAG)</h3>
<p>The most common form worldwide. The internal drainage angle of the eye remains anatomically open, but the microscopic sponge-like drainage meshwork (trabecular meshwork) becomes partially clogged over time. Fluid drains out too slowly, causing intraocular pressure to rise gradually and painless optic nerve damage to accumulate silently.</p>

<h3>2. Angle-Closure Glaucoma</h3>
<p>Occurs when the iris (coloured part of the eye) bulges forward and physically narrows or blocks the drainage angle. It is particularly common in Asian populations, hyperopic (far-sighted) eyes, and individuals with small eye anatomy. It can present acutely with severe pain or develop silently as chronic angle-closure.</p>

<h3>3. Normal-Tension Glaucoma (NTG)</h3>
<p>Optic nerve damage and characteristic visual field loss occur even though the measured intraocular pressure remains consistently within the "normal" statistical range (10–21 mmHg). It is often linked to sensitive optic nerve heads, vascular dysregulation, low systemic blood pressure, or vasospasms.</p>

<h3>4. Secondary Glaucoma</h3>
<p>Glaucoma caused by an identifiable external or secondary ocular condition. Common triggers include eye injuries, advanced diabetic eye disease (neovascular glaucoma), internal uveitis inflammation, mature hypermature cataracts (phacolytic glaucoma), or prolonged, unmonitored use of steroid eye drops or skin creams.</p>

<h3>5. Congenital & Pediatric Glaucoma</h3>
<p>A rare condition present from birth or early childhood resulting from an incorrectly formed drainage angle in the womb. Prompt surgical intervention is necessary to prevent permanent visual impairment.</p>

<h2>Diagnostic Tests: How Glaucoma is Detected</h2>
<p>A single pressure check is never enough to diagnose or rule out glaucoma. Our clinic conducts a thorough 5-point structural and functional assessment:</p>
<ul>
  <li><strong>Applanation Tonometry:</strong> The gold standard clinical method to measure intraocular pressure accurately.</li>
  <li><strong>Pachymetry:</strong> Ultrasonic or optical measurement of central corneal thickness, which calibrates true eye pressure readings (naturally thin or thick corneas can skew readings).</li>
  <li><strong>Gonioscopy:</strong> Examination of the eye's drainage angle using a specialized mirrored contact lens to definitively differentiate between open and closed angles.</li>
  <li><strong>Visual Field Testing (Automated Perimetry):</strong> A computer-guided test that maps your peripheral sensitivity, detecting microscopic blind spots long before you notice them.</li>
  <li><strong>OCT Optic Nerve Head & RNFL Scan:</strong> High-resolution digital imaging that measures the thickness of the retinal nerve fiber layer, catching structural nerve thinning years before visual field changes occur.</li>
</ul>

<h2>Treatment and Management Options</h2>
<p>While existing optic nerve damage cannot be reversed, glaucoma is highly manageable. Lowering intraocular pressure protects the remaining nerve fibers from further stress:</p>
<ul>
  <li><strong>Prescription Eye Drops:</strong> The first line of defense. Daily drops either decrease fluid production or enhance drainage outflow. Drops must be taken consistently every single day as prescribed.</li>
  <li><strong>Laser Trabeculoplasty (SLT):</strong> A gentle, painless in-clinic laser for open-angle glaucoma that stimulates the drainage meshwork to improve natural outflow, often reducing or eliminating the need for daily drops.</li>
  <li><strong>Laser Peripheral Iridotomy (LPI):</strong> A microscopic laser opening created in the peripheral iris for narrow or closed angles, preventing acute pressure spikes.</li>
  <li><strong>Glaucoma Filtration Surgery (Trabeculectomy & Minimally Invasive Glaucoma Surgery - MIGS):</strong> Surgical creation of a tiny bypass channel or microscopic stent to drain excess fluid safely when medications and lasers are insufficient.</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 not-prose">
  <h4 class="font-bold text-[#0A1E3F] text-sm sm:text-base mb-1.5">Who is at Higher Risk for Glaucoma?</h4>
  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
    Annual screening after age 40 is strongly advised if you have a <strong>family history of glaucoma</strong>, elevated eye pressure, diabetes, hypertension, high myopia, or a history of long-term steroid medication use. A quick 15-minute clinical check can preserve your vision for a lifetime.
  </p>
</div>"""

# 4. Dry Eye, Lazy Eye and Red Eye
body_dry_lazy_red = """<blockquote><p><em>"From digital screen-induced dryness to pediatric lazy eye and red eye warnings, understanding what your eyes are telling you is essential for lasting ocular health."</em></p><p>— <strong>Dr. Sandhya Gaur</strong>, Consultant Ophthalmologist (MD AIIMS)</p></blockquote>

<h2>Part 1: Dry Eye Disease (Causes, Symptoms, and Daily Relief)</h2>
<p><strong>Dry eye disease</strong> occurs when your eyes either do not produce enough tears, or the tears produced evaporate too quickly due to poor quality. Tears are not just water—they are a complex three-layered biological shield (oil, water, and mucin) that keeps the cornea clear, nourished, and infection-free.</p>

<h3>Symptoms of Dry Eye</h3>
<ul>
  <li>Persistent burning, stinging, or gritty sensation, as if sand or an eyelash is stuck in the eye</li>
  <li>Redness, heavy eyelids, and tired eyes by late afternoon</li>
  <li>Fluctuating blurred vision that temporarily clears when you blink hard</li>
  <li>Paradoxical watery eyes: reflex excessive tearing triggered by corneal surface irritation</li>
  <li>Stringy mucus around the eyes and discomfort when wearing contact lenses</li>
</ul>

<h3>Common Causes of Dry Eye</h3>
<ul>
  <li><strong>Prolonged Screen Time:</strong> Staring intently at computers and mobile displays cuts your blink rate by over 50%, causing tear film evaporation.</li>
  <li><strong>Environmental Factors:</strong> Air conditioning, ceiling fans, dry air, vehicular smoke, and dust.</li>
  <li><strong>Meibomian Gland Dysfunction (MGD):</strong> Blockage of tiny oil glands along the eyelid margins, causing tears to lack the protective oil seal.</li>
  <li><strong>Aging & Hormonal Changes:</strong> Particularly common in women post-menopause.</li>
  <li><strong>Medications:</strong> Antihistamines, decongestants, blood pressure drugs, antidepressants, and oral acne medications.</li>
</ul>

<h3>Practical Tips for Relief</h3>
<ul>
  <li>Follow the <strong>20-20-20 rule</strong> during computer and reading work.</li>
  <li>Practice deliberate, complete blinking while working at monitors.</li>
  <li>Use preservative-free lubricating eye drops recommended by your ophthalmologist.</li>
  <li>Apply warm compresses to your closed eyelids for 5 minutes daily to unblock natural tear oil glands.</li>
  <li>Position computer monitors slightly below eye level so your eyelids cover more of the ocular surface.</li>
</ul>

<h2>Part 2: Amblyopia / Lazy Eye in Children (Why Action Before Age 7 is Vital)</h2>
<p><strong>Amblyopia (lazy eye)</strong> occurs when one eye (or occasionally both eyes) fails to develop normal visual acuity during early childhood because the brain and the eye are not communicating properly. The eye itself looks completely normal, but the brain favours the stronger eye and largely ignores visual signals from the weaker eye.</p>

<h3>Why Early Treatment Matters</h3>
<p>The visual pathways between the eye and the brain develop rapidly from birth until around age 7 to 8. During this critical window, the brain's visual cortex is highly plastic and responsive to treatment. <strong>If amblyopia is not diagnosed and treated before age 7 or 8, the vision deficit typically becomes permanent and cannot be corrected in adulthood.</strong></p>

<h3>Causes of Lazy Eye</h3>
<ul>
  <li><strong>Refractive Amblyopia (Unequal Glasses Power):</strong> One eye has a significantly higher glasses prescription (astigmatism or hyperopia) than the other, causing the brain to rely solely on the sharper eye.</li>
  <li><strong>Strabismic Amblyopia (Squint):</strong> The eyes are misaligned or turned (inward, outward, upward). To avoid double vision, the child's brain suppresses the turned eye.</li>
  <li><strong>Deprivation Amblyopia:</strong> A physical blockage (such as a congenital cataract, cloudy cornea, or droopy eyelid/ptosis) prevents clear light from entering the eye during infancy.</li>
</ul>

<h3>How Amblyopia is Treated</h3>
<ul>
  <li><strong>Prescription Eyeglasses:</strong> Correcting the underlying refractive power with full-time glasses.</li>
  <li><strong>Patching Therapy (Occlusion):</strong> Covering the stronger eye with an adhesive eye patch for a specified number of hours each day. This forces the brain to use and strengthen the visual pathways of the weaker eye.</li>
  <li><strong>Atropine Eye Drops:</strong> Medicated drops placed in the stronger eye to temporarily blur its near vision, encouraging the child to use the amblyopic eye.</li>
</ul>

<h2>Part 3: Red Eye and Eye Injections (Understanding Causes and Safety)</h2>
<p>A red eye is one of the most frequent reasons patients seek clinical care. While often caused by harmless minor irritation, redness can also herald sight-threatening inflammation or infection.</p>

<h3>When Does a Red Eye Require Immediate Medical Care?</h3>
<p>Never treat a red eye casually. Seek urgent ophthalmic evaluation if redness is accompanied by:</p>
<ul>
  <li>Moderate to severe eye pain or deep aching around the brow</li>
  <li>Extreme sensitivity to light (inability to open the eye in daylight)</li>
  <li>Noticeable reduction or blurring of vision</li>
  <li>A visible white or grey spot on the clear cornea</li>
  <li>Unequal pupil sizes or a fixed, dilated pupil</li>
  <li>Copious thick yellow or green discharge (especially in contact lens wearers)</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <div class="flex items-start gap-3.5">
    <div class="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-800 flex items-center justify-center shrink-0 font-bold text-lg">⚠️</div>
    <div class="space-y-2 flex-1">
      <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F]">Critical Warning: Never Self-Medicate with Steroid Eye Drops</h3>
      <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
        Many over-the-counter chemist drops contain potent steroids (such as dexamethasone, betamethasone, or prednisolone). While they may make a red eye temporarily feel soothing, <strong>unsupervised steroid use causes devastating complications:</strong>
      </p>
      <ul class="text-xs sm:text-sm text-slate-800 space-y-1 list-disc pl-5">
        <li>Rapid elevation of eye pressure causing irreversible steroid-induced glaucoma and blindness</li>
        <li>Rapid worsening of fungal or viral corneal infections, leading to corneal ulcers and perforation</li>
        <li>Premature cataract formation</li>
      </ul>
      <p class="text-xs text-rose-900 font-semibold pt-1">
        Always obtain an accurate slit-lamp diagnosis before using any medicated drops.
      </p>
    </div>
  </div>
</div>

<h3>Understanding Intravitreal Eye Injections</h3>
<p>Patients are often understandably anxious when informed they need an injection in the eye. However, modern <strong>intravitreal injections</strong> (delivering anti-VEGF medications or steroids) are among the most routine, safe, and sight-saving procedures performed in ophthalmology today.</p>
<p>The eye is thoroughly numbed with topical anesthetic drops before the procedure. The injection itself takes less than two seconds, using a needle thinner than an eyelash. Patients feel only slight pressure rather than sharp pain, and can return home immediately afterwards.</p>"""

# 5. Cornea and Corneal Disorders
body_cornea = """<blockquote><p><em>"The cornea is the crystal-clear dome that acts as the window of your eye. Maintaining its clarity and smooth contour is essential for sharp, glare-free vision."</em></p><p>— <strong>Dr. Sandhya Gaur</strong>, Senior Consultant Eye Surgeon (MD AIIMS)</p></blockquote>

<h2>What is the Cornea and What Does It Do?</h2>
<p>The <strong>cornea</strong> is the transparent, dome-shaped outer window covering the front of the eye. It sits directly in front of the coloured iris and the pupil. The cornea serves two fundamental biological purposes:</p>
<ul>
  <li><strong>Protection:</strong> It acts as a resilient mechanical barrier, shielding the delicate internal structures of the eye from dust, debris, bacteria, and ultraviolet rays.</li>
  <li><strong>Optical Focusing:</strong> The cornea contributes roughly <strong>two-thirds of the eye's total focusing power</strong>. Its smooth curvature bends incoming light rays so they pass cleanly through the pupil and lens to focus sharply onto the retina.</li>
</ul>
<p>When the cornea becomes infected, scratched, scarred, swollen, or loses its normal curvature, light scatters irregularly and vision becomes blurred, distorted, or cloudy. Most corneal conditions respond exceptionally well when diagnosed and treated in their early stages.</p>

<h2>Symptoms of Corneal Disorders</h2>
<p>The cornea contains more sensory nerve endings per square millimeter than virtually any other tissue in the human body. As a result, corneal conditions usually produce noticeable, distinct symptoms:</p>
<ul>
  <li>Sharp eye pain or a constant sensation that sand, grit, or a foreign object is trapped in the eye</li>
  <li>Redness and bloodshot appearance of the eye</li>
  <li>Excessive watering or thick, sticky discharge</li>
  <li>Blurred, hazy, or foggy vision that cannot be cleared by blinking</li>
  <li>Extreme sensitivity to light (photophobia), making it difficult to keep the eyes open</li>
  <li>A visible white or greyish spot or opacity on the dark central part of the eye</li>
  <li>Rapidly changing cylindrical glasses power, ghosting around objects, or distorted vision</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 border-2 border-rose-300 text-rose-950 not-prose">
  <div class="flex items-start gap-3.5">
    <div class="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-800 flex items-center justify-center shrink-0 font-bold text-lg">🚨</div>
    <div class="space-y-2 flex-1">
      <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F]">Emergency Signs: Corneal Ulcers (Infectious Keratitis)</h3>
      <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
        A corneal ulcer is an open wound or deep infection on the cornea that requires emergency same-day treatment. <strong>Seek urgent ophthalmic care if you have:</strong>
      </p>
      <ul class="text-xs sm:text-sm text-slate-800 space-y-1 list-disc pl-5">
        <li>Severe, worsening eye pain, tearing, and inability to face light</li>
        <li>A visible white or greyish spot on the clear cornea</li>
        <li>Severe redness with yellow or green discharge</li>
        <li>Pain or redness after sleeping with contact lenses, or after eye trauma from vegetable/plant matter</li>
      </ul>
      <p class="text-xs text-rose-900 font-semibold pt-1">
        Delaying treatment for a corneal ulcer can lead to permanent corneal scarring or perforation within 24 to 48 hours.
      </p>
    </div>
  </div>
</div>

<h2>Common Corneal Conditions Explained</h2>

<h3>1. Corneal Infections (Keratitis / Corneal Ulcer)</h3>
<p>Infections caused by bacteria, viruses (such as Herpes Simplex), fungi, or parasites (Acanthamoeba). Contact lens wearers are at particularly high risk if lenses are cleaned with tap water or worn overnight. Immediate microbiological scraping and targeted antimicrobial therapy are essential.</p>

<h3>2. Keratoconus</h3>
<p>A progressive corneal condition where the normally round, dome-shaped cornea thins and gradually bulges forward into an irregular cone shape. It typically begins in adolescence or early twenties, causing rapid changes in cylindrical glasses power, high astigmatism, distorted vision, and glare around lights. <strong>Chronic, vigorous eye rubbing is one of the strongest triggers for keratoconus progression.</strong></p>

<h3>3. Corneal Trauma, Scratches & Foreign Bodies</h3>
<p>Corneal abrasions (scratches from fingernails, paper edges, or tree branches) and foreign bodies (flying metal sparks or dust particles during industrial work) are common ocular emergencies that require prompt antibiotic protection and safe removal.</p>

<h3>4. Corneal Dystrophies & Endothelial Edema</h3>
<p>Inherited structural disorders such as <strong>Fuchs' Endothelial Dystrophy</strong>, where the inner pumping cells (endothelium) gradually fail, causing fluid to accumulate in the cornea (edema). Patients experience foggy morning vision that slowly clears as the day progresses.</p>

<h3>5. Pterygium (Surfer's Eye)</h3>
<p>A fleshy, non-cancerous pink growth of conjunctival tissue that extends onto the clear cornea. Caused by chronic exposure to ultraviolet (UV) sunlight, wind, and environmental dust. When large, it pulls on the cornea, causing astigmatism and obscuring the visual axis.</p>

<h2>How Corneal Disorders are Diagnosed</h2>
<p>Accurate corneal evaluation requires high-magnification clinical tools:</p>
<ul>
  <li><strong>Slit-Lamp Biomicroscopy:</strong> Direct microscopic visualization of all 5 layers of the cornea, tear film stability, and ulcer depth.</li>
  <li><strong>Fluorescein Dye Staining:</strong> Specialized medical dye illuminated with cobalt blue light to highlight microscopic epithelial breaks, scratches, and active ulcers.</li>
  <li><strong>Pentacam Corneal Topography & Tomography:</strong> 3D elevation and curvature mapping of both the anterior and posterior corneal surfaces to detect early keratoconus before vision changes occur.</li>
  <li><strong>Pachymetry:</strong> Measurement of corneal thickness down to single-micron precision, critical for assessing corneal swelling and LASIK safety.</li>
  <li><strong>Microbiological Culture & Sensitivities:</strong> Scraping active ulcers to identify the specific bacterial or fungal pathogen and prescribe customized fortified antibiotic drops.</li>
</ul>

<h2>Treatment and Advanced Surgical Protocols</h2>
<ul>
  <li><strong>Targeted Medical Therapy:</strong> Intensive fortified antimicrobial drops, antivirals, and therapeutic soft contact lenses for epithelial healing.</li>
  <li><strong>Corneal Collagen Cross-Linking (C3R):</strong> A proven procedure that strengthens corneal biomechanics using riboflavin (vitamin B2) drops activated by controlled UV-A light, permanently halting keratoconus progression.</li>
  <li><strong>Pterygium Excision with Conjunctival Autograft:</strong> Microsurgical removal of the growth combined with a healthy conjunctival graft (secured with fibrin tissue glue rather than stitches) to ensure rapid healing and virtually eliminate recurrence.</li>
  <li><strong>Corneal Transplantation (Keratoplasty):</strong> Replacing scarred or cloudy cornea with healthy donor corneal tissue. Modern partial-thickness transplants (such as DMEK or DSAEK for endothelial failure, and DALK for stromal disease) replace only the diseased layer, ensuring faster recovery and significantly lower rejection rates.</li>
</ul>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 not-prose">
  <h4 class="font-bold text-[#0A1E3F] text-sm sm:text-base mb-1.5">Essential Rules for Daily Corneal Safety</h4>
  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
    Never sleep, shower, or swim in contact lenses. Always wear certified protective eyewear when grinding metal, gardening, or handling household chemicals. Never rub itchy eyes vigorously—use cool compresses and anti-allergy drops instead. And never use over-the-counter steroid eye drops for a red eye without a slit-lamp exam.
  </p>
</div>"""

# 6. Computer Vision Syndrome
body_cvs = """<blockquote><p><em>"Digital eye strain is one of the modern world's most widespread occupational hazards. The good news is that it causes no permanent damage and is straightforward to manage once you understand healthy screen habits."</em></p><p>— <strong>Dr. Sandhya Gaur</strong>, Consultant Ophthalmologist (MD AIIMS)</p></blockquote>

<h2>What is Computer Vision Syndrome (Digital Eye Strain)?</h2>
<p><strong>Computer Vision Syndrome (CVS)</strong>, also widely known as <strong>digital eye strain</strong>, refers to a collection of eye and vision-related complaints caused by prolonged, uninterrupted use of digital displays—including desktop computers, laptops, tablets, e-readers, and smartphones.</p>
<p>In our modern screen-dominated work and educational environments, it affects professionals, students, software engineers, gamers, and children alike. Digital displays place unique physical demands on our visual system that printed pages do not: characters lack the sharp contrast of printed ink, screen glare and reflections cause constant visual noise, and our viewing distances change dynamically.</p>
<p>Fortunately, computer vision syndrome does not cause permanent damage to your eyes. With proper screen ergonomics, regular rest breaks, and simple optical adjustments, symptoms can be completely relieved.</p>

<h2>Common Symptoms of Digital Eye Strain</h2>
<p>If you spend more than two to three continuous hours looking at screens daily, you may recognize these common symptoms:</p>
<ul>
  <li><strong>Tired, heavy, or aching eyes:</strong> A dull ache around the brow, forehead, or behind the eyes by late afternoon.</li>
  <li><strong>Dryness, burning, or grittiness:</strong> Eyes feeling scratchy, irritated, or as if sand particles are trapped inside.</li>
  <li><strong>Redness and reflex watering:</strong> Eyes appearing bloodshot or paradoxically tearing up due to surface dryness.</li>
  <li><strong>Transient blurred vision:</strong> Looking up from your screen into the distance and finding that objects take several seconds to come into focus.</li>
  <li><strong>Frontal headaches & brow tension:</strong> Recurring headaches after sustained computer work.</li>
  <li><strong>Neck, shoulder, and back stiffness:</strong> Discomfort caused by poor posture, slouching, or leaning forward toward the display.</li>
</ul>

<h2>Why Do Screens Strain Our Eyes? (The Underlying Biology)</h2>
<p>Understanding why screens tire your eyes helps you take effective corrective steps:</p>

<h3>1. We Forget to Blink</h3>
<p>Under normal conditions, humans blink naturally roughly <strong>15 to 20 times per minute</strong>. Blinking spreads a fresh, protective layer of tears evenly across the clear cornea. However, studies show that when staring intently at a digital screen, our <strong>blink rate plummets by more than 50% (down to just 5 to 7 blinks per minute)</strong>. Furthermore, many screen blinks are "incomplete" blinks. The tear film rapidly evaporates, leaving corneal epithelial cells exposed to dry air.</p>

<h3>2. Continuous Near Accommodation</h3>
<p>When you focus on close objects like a monitor or phone, tiny internal muscles in the eye (the <strong>ciliary focusing muscles</strong>) must contract continuously to maintain sharp focus. Staring at a screen for hours without a break keeps these muscles in continuous spasm, leading to severe muscular fatigue and difficulty refocusing on distant objects.</p>

<h3>3. Uncorrected Minor Glasses Power</h3>
<p>Even a tiny, unnoticed amount of astigmatism (cylinder) or early reading difficulty (presbyopia after age 40) forces your eyes' focusing muscles to work twice as hard to keep digital text legible, accelerating eye strain.</p>

<h3>4. Glare, Reflections & Improper Lighting</h3>
<p>Monitors that are set excessively bright compared to a dark room, or positioned directly opposite bright windows or harsh overhead fluorescent lights, create glare that forces optical processing systems to strain continuously.</p>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 not-prose">
  <div class="flex items-start gap-3.5">
    <div class="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-800 flex items-center justify-center shrink-0 font-bold text-lg">💡</div>
    <div class="space-y-2 flex-1">
      <h3 class="text-base sm:text-lg font-bold text-[#0A1E3F]">The 20-20-20 Rule: The Most Effective Eye Relief Habit</h3>
      <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
        To prevent focusing muscle fatigue and encourage regular blinking, follow the internationally recommended <strong>20-20-20 rule:</strong>
      </p>
      <div class="p-3.5 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm text-[#0A1E3F] font-semibold">
        Every <strong>20 minutes</strong> of screen time, pause and look at an object at least <strong>20 feet away</strong> for at least <strong>20 seconds</strong>.
      </div>
      <p class="text-xs text-slate-600 leading-relaxed pt-1">
        Looking 20 feet away completely relaxes your eye's internal ciliary focusing muscles, allowing them to rest just like stretching your legs during a long walk.
      </p>
    </div>
  </div>
</div>

<h2>Workstation and Lighting Setup Tips for Healthy Eyes</h2>
<ul>
  <li><strong>Screen Position:</strong> Position your display roughly arm's length away (20 to 26 inches). The top of the monitor screen should be at or slightly below eye level, so you gaze slightly downward (15 to 20 degrees). This allows your eyelids to cover more of the ocular surface, reducing tear evaporation.</li>
  <li><strong>Adjust Text Size & Contrast:</strong> Increase font size on your browser and document editors so you can read effortlessly without leaning forward or squinting.</li>
  <li><strong>Balance Room Lighting:</strong> Avoid working on bright screens in pitch-dark rooms. Match the monitor brightness to the ambient light of your room, and angle displays away from direct window glare.</li>
  <li><strong>Ergonomic Posture:</strong> Sit upright with your back supported, feet flat on the floor, and wrists resting comfortably. Take a short 2-minute walk or stretch every hour.</li>
  <li><strong>Screen-Free Bedtime:</strong> Avoid staring at mobile phones or tablets in bed for at least 45 to 60 minutes before sleeping to ensure healthy sleep cycles.</li>
</ul>

<h2>Clinical Treatment & When to See an Eye Doctor</h2>
<p>If simple breaks and workstation adjustments do not fully resolve your discomfort, schedule a clinical eye check-up:</p>
<ul>
  <li><strong>Prescription Lubricating Eye Drops:</strong> Preservative-free artificial tears restore the ocular tear film, relieving burning and grittiness throughout work hours.</li>
  <li><strong>Computer-Specific Glasses:</strong> If you wear progressive or bifocal glasses, specialized computer lenses tuned specifically to the 20–26 inch desktop distance prevent neck strain and keep text sharp without awkward head tilting.</li>
  <li><strong>Anti-Reflective Lens Coatings:</strong> Quality anti-reflective (AR) coatings minimize distracting reflections from overhead office lighting and monitors.</li>
  <li><strong>Rule Out Hidden Refractive Power:</strong> A precise dilated refraction test can identify subtle astigmatism or muscle alignment imbalances that trigger persistent headaches.</li>
</ul>"""

# Load existing blogs.json
with open('src/data/blogs.json', 'r', encoding='utf-8') as f:
    blogs = json.load(f)

# Update the bodies
blogs[0]['body'] = body_retina
blogs[1]['body'] = body_refractive_errors
blogs[2]['body'] = body_glaucoma
blogs[3]['body'] = body_dry_lazy_red
blogs[4]['body'] = body_cornea
blogs[5]['body'] = body_cvs

# Save updated blogs.json
with open('src/data/blogs.json', 'w', encoding='utf-8') as f:
    json.dump(blogs, f, indent=2, ensure_ascii=False)

print("Updated 6 articles in src/data/blogs.json with rich editorial article content!")
