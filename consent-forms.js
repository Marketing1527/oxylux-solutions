// Consent content for each bookable service. HBOT text is the clinic's own form.
// The other services are drafts that need review by the Medical Director and the clinic's attorney.
(function () {
  var hbot = {
  "id": "hbot",
  "name": "Hyperbaric Oxygen Therapy",
  "formTitle": "Hyperbaric Oxygen Therapy Consent Form",
  "blurb": "Pressurized oxygen in a private hard-shell chamber",
  "time": "60 to 90 minutes",
  "screens": [
    {
      "name": "rx",
      "title": "Are you currently prescribed or taking any of these medications?",
      "options": [
        {
          "value": "Bleomycin",
          "label": "Bleomycin",
          "none": false
        },
        {
          "value": "Disulfiram",
          "label": "Disulfiram",
          "none": false
        },
        {
          "value": "Mafenide acetate",
          "label": "Mafenide acetate",
          "none": false
        },
        {
          "value": "None of these",
          "label": "None of these",
          "none": true
        }
      ]
    },
    {
      "name": "dx",
      "title": "Have you been diagnosed with, or are you suspected of having, any of the following?",
      "options": [
        {
          "value": "Hereditary spherocytosis",
          "label": "Hereditary spherocytosis",
          "none": false
        },
        {
          "value": "Sickle cell anemia",
          "label": "Sickle cell anemia",
          "none": false
        },
        {
          "value": "COPD",
          "label": "COPD",
          "none": false
        },
        {
          "value": "None of these",
          "label": "None of these",
          "none": true
        }
      ]
    }
  ],
  "contra": {
    "title": "I understand I should not undergo treatment if I have any of the following diagnoses or symptoms. Select any that apply to you.",
    "options": [
      {
        "value": "High fever",
        "label": "High fever",
        "none": false
      },
      {
        "value": "Flown in the last 24 hours",
        "label": "Have flown in the last 24 hours",
        "none": false
      },
      {
        "value": "Ear infection or blocked ear canal",
        "label": "Ear infection or blocked ear canal",
        "none": false
      },
      {
        "value": "Optic neuritis",
        "label": "Optic neuritis",
        "none": false
      },
      {
        "value": "Severe lung or heart disease",
        "label": "Severe lung or heart disease",
        "none": false
      },
      {
        "value": "Full or partial pneumothorax",
        "label": "Full or partial pneumothorax (collapsed lung)",
        "none": false
      },
      {
        "value": "Seizure disorder",
        "label": "Seizure disorder",
        "none": false
      },
      {
        "value": "Emphysema",
        "label": "Emphysema",
        "none": false
      },
      {
        "value": "Sinus or upper respiratory infection",
        "label": "Sinus or upper respiratory infection",
        "none": false
      },
      {
        "value": "Glaucoma",
        "label": "Glaucoma",
        "none": false
      },
      {
        "value": "Aneurysm",
        "label": "Aneurysm",
        "none": false
      },
      {
        "value": "Untreated asthma or asthma attack in last 24 hours",
        "label": "Untreated asthma, or an asthma attack in the last 24 hours",
        "none": false
      },
      {
        "value": "None of the above apply to me",
        "label": "None of the above apply to me",
        "none": true
      }
    ]
  },
  "acks": [
    {
      "id": "i_about",
      "title": "About hyperbaric oxygen therapy",
      "paras": [
        "Hyperbaric Oxygen Therapy (HBOT) is a therapy that increases the amount of oxygen the body can absorb at a cellular level. The treatment supplies oxygen in a sealed chamber at a higher-than-normal atmospheric pressure, which allows the oxygen to dissolve more easily into liquids such as blood plasma and cerebrospinal fluid. The body’s absorption of the increased oxygen is reported to be beneficial for a wide range of ailments. However, the FDA only approves HBOT for certain specific conditions. Other conditions for which HBOT is often used are considered “off-label.” Although many off-label conditions have been studied with positive results, I understand that no treatment outcome is guaranteed, and the fees I pay are for services rendered, not for any benefits I may receive or expect or hope to receive. I understand it is possible that I may not observe or realize any benefit from the treatment, and that HBOT is not intended as a cure for any condition or disease. I further understand the treatment is not a substitute for other treatment suggested or prescribed by my physician."
      ]
    },
    {
      "id": "i_ear",
      "title": "Ear pressure (otic barotrauma)",
      "paras": [
        "Possible side effects of HBOT include otic barotrauma: ear pain or damage to the eardrum caused by rapid changes in pressure, such as when a plane descends to land. To keep pressure equal on both sides of the eardrum, air must move freely between the nasopharynx and middle ear. When the chamber is pressurized, I understand that I must be able to equalize the pressure in my ears to avoid possible severe ear discomfort. The most effective method is to hold the nose, close the mouth, and blow gently through the nose. Other methods include yawning, swallowing, and holding the nose while swallowing.",
        "<strong>If the pressure in my ears fails to equalize using any of these methods, I agree to tell the attendant about any discomfort immediately.</strong> The attendant will adjust the pressure to try to relieve the discomfort, but if the pressure in my ears cannot be equalized, the treatment will be stopped promptly. In that event, I understand no further sessions will be scheduled for me until I have obtained a release from my physician."
      ]
    },
    {
      "id": "i_gi",
      "title": "Gastrointestinal effects",
      "paras": [
        "I understand that HBOT may assist my body in detoxifying digestive flora. As a result, I may experience some discomfort within the first 36 hours following a session. Symptoms may include loss of appetite, stomachache, constipation or diarrhea, headache, body aches, irritability, or other emotional upset. I understand that although this is a normal process, if symptoms persist beyond 36 hours, I must consult a physician for evaluation."
      ]
    },
    {
      "id": "i_sugar",
      "title": "Drop in blood sugar",
      "paras": [
        "Insulin-dependent diabetics may experience a drop in blood sugar while in the chamber. If I take insulin, I understand that I must test my blood sugar before my session and eat a snack if my level is under 150. I must test again when I leave the chamber and eat a snack before leaving the facility if my level is under 150. I agree to tell the attendant immediately if I feel uncomfortable at any time during the session."
      ]
    },
    {
      "id": "i_other",
      "title": "Other side effects",
      "paras": [
        "Other side effects may include headache, nausea, drowsiness, hyperactivity, dizziness, claustrophobia, or blurred vision."
      ]
    },
    {
      "id": "i_jewelry",
      "title": "Jewelry and sharp objects",
      "paras": [
        "Piercings and jewelry will need to be removed where possible. No sharp objects are allowed in the HBOT chamber."
      ]
    },
    {
      "id": "i_guarantee",
      "title": "No guarantee of results",
      "paras": [
        "Although hyperbaric therapy has been reported to be beneficial for a wide range of conditions, this therapy is not meant as a cure for any condition or disease, and no therapeutic outcome can be guaranteed. OxyLux Solutions does not in any way recommend HBOT as a substitute for any medical treatment prescribed or suggested by a physician, and makes no guarantee of any results an individual may experience."
      ]
    }
  ],
  "legal": [
    "I, {{NAME}}, acknowledge that I have read the above information completely. I have received answers to any questions I may have about the treatment. I am fully informed of the possible side effects and complications that may arise from the treatment. Being fully informed, I agree to obtain this treatment, and I hereby release and hold harmless OxyLux Solutions, its employees, agents, representatives, lessees, and assigns from liability for any and all effects or lack thereof, side effects, or complications that may arise as a result of the HBOT treatment.",
    "I hereby authorize OxyLux Solutions or its employees to take medical photographs for the purpose of teaching or publication. I understand that I will not be identified by name and that my anonymity will be preserved in any presentation or publication.",
    "I consent to the release of information and/or disclosure of any part of my medical record by any physician, hospital, accreditation, or regulatory organization responsible for monitoring or evaluating health facilities, as well as any other facility of which I have been a client."
  ]
};

  // Shared helpers for the services below
  function none(label) { return { value: label || 'None of these apply to me', label: label || 'None of these apply to me', none: true }; }
  function list(items) { return items.map(function (t) { return { value: t, label: t }; }).concat([none()]); }
  function legal(what) {
    return [
      'I, {{NAME}}, acknowledge that I have read the above information completely. I have had the chance to ask questions about ' + what + ' and have received answers. I am fully informed of the possible side effects and complications. Being fully informed, I agree to receive this treatment, and I hereby release and hold harmless OxyLux Solutions, its employees, agents, representatives, lessees, and assigns from liability for any and all effects or lack thereof, side effects, or complications that may arise as a result of the treatment.',
      'I understand that I may stop or refuse treatment at any time, and that I should tell a member of the OxyLux team right away if anything feels wrong during or after my visit.',
      'I consent to the release of information and/or disclosure of any part of my medical record by any physician, hospital, accreditation, or regulatory organization responsible for monitoring or evaluating health facilities, as well as any other facility of which I have been a client.'
    ];
  }
  function noGuarantee(what) {
    return { id: 'i_guarantee', title: 'No guarantee of results', paras: ['Results vary from person to person. I understand that OxyLux Solutions makes no guarantee of any result from ' + what + ', that it is not a cure for any condition or disease, and that it does not replace care from my physician. The fees I pay are for services rendered.'] };
  }

  var iv = {
    id: 'iv', name: 'IV Therapy', formTitle: 'IV Therapy Consent Form', blurb: 'Fluids and nutrients delivered through an IV', time: 'About 45 to 60 minutes',
    screens: [],
    contra: { title: 'I understand IV therapy may not be safe for me if any of the following apply. Select any that apply to you.', options: list([
      'Heart failure or other serious heart disease', 'Kidney disease, dialysis or reduced kidney function', 'Liver disease', 'High blood pressure that is not controlled', 'Fluid in the lungs or swelling in the legs', 'G6PD deficiency', 'Pregnant or breastfeeding', 'Bleeding disorder or taking blood thinners', 'Active infection or fever', 'Allergy to any vitamin, medication or ingredient in my IV'
    ]) },
    acks: [
      { id: 'i_about', title: 'About IV therapy', paras: ['IV therapy delivers fluids, vitamins, minerals or other ingredients directly into a vein through a small catheter. A licensed clinician will review my health history and decide whether IV therapy is appropriate for me and what it should contain. I understand that many IV wellness ingredients have not been evaluated by the FDA for wellness purposes.'] },
      { id: 'i_placement', title: 'IV placement risks', paras: ['Placing an IV may cause pain, bruising, swelling, or bleeding at the site. Less commonly, fluid can leak into the surrounding tissue (infiltration), the vein can become inflamed (phlebitis), a clot can form, a nerve can be irritated, or the site can become infected. More than one attempt may be needed. I will tell the clinician right away if I feel pain, burning or swelling.'] },
      { id: 'i_reaction', title: 'Reactions and fluid overload', paras: ['Possible reactions include flushing, a warm sensation, chest or stomach tightness (especially with NAD+), nausea, headache, dizziness, an unusual taste in the mouth, or fainting. Rarely, serious allergic reactions can occur and may be life-threatening. Too much fluid can strain the heart and lungs, which is a greater risk for people with heart or kidney disease. I will tell the clinician right away if I have chest pain, shortness of breath, rash, itching, or swelling of my face or throat.'] },
      { id: 'i_aftercare', title: 'After my visit', paras: ['I will watch the IV site for redness, warmth, swelling, drainage or increasing pain, and I will call OxyLux or seek medical care if any of these occur. If I have trouble breathing, chest pain, or swelling of my face or throat, I will call 911.'] },
      noGuarantee('IV therapy')
    ],
    legal: legal('IV therapy')
  };

  var postsurgical = {
    id: 'postsurgical', name: 'Post-Surgical Massage', formTitle: 'Post-Surgical Massage Consent Form', blurb: 'Gentle lymphatic massage for recovery after surgery', time: '60 minutes',
    screens: [],
    contra: { title: 'Post-surgical massage may need to be changed, postponed or cleared by my surgeon or physician if any of the following apply. Select any that apply to you.', options: list([
      'Fever or active infection', 'Blood clot or history of deep vein thrombosis', 'Congestive heart failure or serious heart disease', 'Kidney failure or kidney disease', 'Cancer or current cancer treatment', 'Lymphedema', 'Taking blood thinners or a bleeding disorder', 'Surgery in the last 6 weeks', 'Pregnant', 'Skin infection, rash or open wound in the treatment area', 'Thyroid condition that is not controlled'
    ]) },
    acks: [
      { id: 'i_about', title: 'About post-surgical massage', paras: ['Post-surgical massage uses gentle, rhythmic lymphatic drainage techniques that encourage the movement of lymph fluid through the body during recovery from surgery or a cosmetic procedure. I understand that massage therapists do not diagnose illness or injury, and that post-surgical massage does not replace care from my surgeon.'] },
      { id: 'i_effects', title: 'Possible effects', paras: ['After a session I may feel tired, lightheaded or thirsty, or need to urinate more often. Mild soreness or tenderness is possible. Moving fluid can place extra demand on the heart and kidneys, which is why I have listed my health conditions. I will tell my therapist right away if anything is uncomfortable, and the therapist will adjust or stop.'] },
      { id: 'i_surgery', title: 'After surgery', paras: ['If I had a recent surgery or cosmetic procedure, I will tell my therapist the date and type of procedure and follow my surgeon\u2019s instructions. I understand my therapist may ask for my surgeon\u2019s clearance before treating me.'] },
      { id: 'i_comfort', title: 'Comfort and boundaries', paras: ['I will be properly draped at all times, and I can ask that any area be left untreated. I can end the session at any time for any reason. I understand massage at OxyLux is strictly therapeutic.'] },
      noGuarantee('post-surgical massage')
    ],
    legal: legal('post-surgical massage')
  };


  var peptide = {
    id: 'peptide', name: 'Peptide Therapy', formTitle: 'Peptide Therapy Consent Form', blurb: 'Provider-prescribed peptide protocols', time: 'About 30 minutes',
    screens: [],
    contra: { title: 'Peptide therapy may not be safe for me if any of the following apply. Select any that apply to you.', options: list([
      'Pregnant, breastfeeding or trying to become pregnant', 'Current cancer, or a history of cancer', 'Diabetes, or taking insulin or blood sugar medicine', 'Kidney or liver disease', 'Heart disease or uncontrolled high blood pressure', 'Taking hormones or other injectable medications', 'Allergy to any peptide, medication or preservative', 'Under 18 years old'
    ]) },
    acks: [
      { id: 'i_about', title: 'About peptide therapy', paras: ['Peptide therapy uses prescription peptides chosen by a licensed provider after reviewing my health history. I understand that some peptides are not FDA-approved for the use they are prescribed for, that some are prepared by compounding pharmacies and are not FDA-approved products, and that research on some peptides is limited.'] },
      { id: 'i_effects', title: 'Possible side effects', paras: ['Possible side effects include redness, itching, swelling or bruising at the injection site, nausea, headache, flushing, dizziness, fatigue, changes in appetite, blood sugar or blood pressure, and allergic reactions, which can rarely be serious. Long-term effects of some peptides are not known. I will tell OxyLux right away about any side effect, and I will call 911 for trouble breathing, chest pain or swelling of my face or throat.'] },
      { id: 'i_use', title: 'Using my peptides safely', paras: ['I will use my peptides exactly as prescribed, store them as instructed, and not share them with anyone. I will keep my follow-up visits and any lab work my provider requests, and I will tell my other doctors that I am using peptide therapy.'] },
      noGuarantee('peptide therapy')
    ],
    legal: legal('peptide therapy')
  };

  var weight = {
    id: 'weight', name: 'Weight Management', formTitle: 'Medical Weight Management Consent Form', blurb: 'Personalized, medically guided weight loss', time: 'About 45 minutes',
    screens: [],
    contra: { title: 'Some weight management medicines may not be safe for me if any of the following apply. Select any that apply to you.', options: list([
      'Pregnant, breastfeeding or trying to become pregnant', 'Personal or family history of medullary thyroid cancer or MEN 2', 'History of pancreatitis', 'Gallbladder disease', 'Type 1 diabetes, or taking insulin or sulfonylureas', 'Kidney disease', 'History of an eating disorder', 'Severe stomach or digestive disease, including gastroparesis', 'Diabetic eye disease (retinopathy)'
    ]) },
    acks: [
      { id: 'i_about', title: 'About medical weight management', paras: ['My program is personalized by a licensed provider and may include nutrition and activity guidance, lab work, and, when appropriate, prescription medication such as a GLP-1 medicine. Some medications may be compounded, and compounded medications are not FDA-approved products. My provider will explain the plan and any medication before I start.'] },
      { id: 'i_effects', title: 'Medication side effects', paras: ['Common side effects of weight loss medications include nausea, vomiting, diarrhea, constipation, stomach pain, reduced appetite and fatigue. Less common but serious risks include dehydration, low blood sugar, gallbladder problems, pancreatitis and kidney problems. Some GLP-1 medicines caused thyroid tumors in animal studies. I will stop and seek medical care right away for severe stomach pain, persistent vomiting, a lump in my neck, or trouble swallowing or breathing.'] },
      { id: 'i_followup', title: 'Follow-up and honesty', paras: ['I will attend my follow-up visits, report changes in my health and medicines, and use any medication only as prescribed. I understand my provider may change or stop my plan if it is not safe for me.'] },
      noGuarantee('medical weight management')
    ],
    legal: legal('medical weight management')
  };

  var prp = {
    id: 'prp', name: 'PRP Therapy', formTitle: 'PRP Therapy Consent Form', blurb: 'Platelet-rich plasma from your own blood', time: '45 to 60 minutes',
    screens: [],
    contra: { title: 'PRP therapy may not be safe for me if any of the following apply. Select any that apply to you.', options: list([
      'Bleeding disorder, or low platelets', 'Taking blood thinners', 'Anemia', 'Active infection or open wound in the treatment area', 'Current cancer or cancer treatment', 'Pregnant or breastfeeding', 'Fever or acute illness', 'Skin condition in the treatment area, such as a cold sore', 'Took aspirin or anti-inflammatory medicine in the last week'
    ]) },
    acks: [
      { id: 'i_about', title: 'About PRP therapy', paras: ['Platelet-rich plasma (PRP) is made from a small sample of my own blood, which is spun in a centrifuge to concentrate the platelets and then applied to or injected into the treatment area. I understand that many cosmetic uses of PRP are not FDA-approved, that results vary from person to person, and that a series of treatments is usually recommended.'] },
      { id: 'i_effects', title: 'Possible side effects', paras: ['The blood draw and treatment may cause pain, bruising, swelling, redness, tenderness or temporary lumps. Less commonly, infection, lightheadedness or fainting during the blood draw, skin discoloration, nerve irritation or an allergic reaction to numbing medicine can occur. I will tell my provider right away if anything is uncomfortable.'] },
      { id: 'i_aftercare', title: 'Before and after treatment', paras: ['I will follow the instructions I am given, including avoiding aspirin and anti-inflammatory medicines before and after treatment if my provider asks. I will contact OxyLux if I notice increasing pain, redness, warmth, drainage or fever.'] },
      noGuarantee('PRP therapy')
    ],
    legal: legal('PRP therapy')
  };

  var venus = {
    id: 'venus', name: 'Venus Legacy', formTitle: 'Venus Legacy Treatment Consent Form', blurb: 'Non-invasive skin and body treatment', time: '30 to 45 minutes',
    screens: [],
    contra: { title: 'I understand Venus Legacy treatment may not be safe for me if any of the following apply. Select any that apply to you.', options: list([
      'Pacemaker, defibrillator or other implanted electronic device', 'Metal implants near the treatment area', 'Pregnant, breastfeeding or undergoing IVF', 'Active infection or open wound in the treatment area', 'Skin cancer, or current cancer treatment', 'Herpes or other heat-triggered skin condition', 'Autoimmune disease affecting the skin', 'Bleeding disorder or taking blood thinners', 'Filler, injectables or a skin procedure in the area recently', 'Reduced feeling in the treatment area', 'Tattoos or permanent makeup in the treatment area'
    ]) },
    acks: [
      { id: 'i_about', title: 'About Venus Legacy', paras: ['Venus Legacy uses multi-polar radio frequency and pulsed electromagnetic fields to heat the skin and the tissue below it. It is non-invasive. I understand a series of treatments is usually recommended, and that any improvement in my skin or the appearance of cellulite is typically temporary and may need maintenance treatments.'] },
      { id: 'i_effects', title: 'Possible side effects', paras: ['During treatment I should feel warmth. Afterward I may have redness, warmth, tenderness or mild swelling that usually fades within hours. Less commonly, treatment may cause blistering, burns, bruising, or lighter or darker patches of skin, which could be lasting. I will tell my provider right away if the heat becomes uncomfortable.'] },
      { id: 'i_aftercare', title: 'Before and after treatment', paras: ['I will remove jewelry and metal from the treatment area. I will follow the aftercare instructions I am given, and I will contact OxyLux if I notice blistering, severe redness or anything else that concerns me.'] },
      noGuarantee('Venus Legacy treatment')
    ],
    legal: legal('Venus Legacy treatment')
  };

  var botox = {
    id: 'botox', name: 'Botox Injections', formTitle: 'Botox Cosmetic Consent Form', blurb: 'Injections to soften facial lines', time: '30 minutes',
    screens: [],
    contra: { title: 'I understand Botox may not be safe for me if any of the following apply. Select any that apply to you.', options: list([
      'Allergy to any botulinum toxin product or ingredient', 'Infection at the injection site', 'Pregnant, breastfeeding or trying to become pregnant', 'Myasthenia gravis, Lambert-Eaton syndrome or ALS', 'Trouble swallowing or breathing', 'Taking aminoglycoside antibiotics or muscle relaxants', 'Bleeding disorder or taking blood thinners', 'Botulinum toxin injection in the last 3 months', 'Drooping eyelid or brow', 'Facial surgery or weakness in the facial muscles'
    ]) },
    acks: [
      { id: 'i_about', title: 'About Botox', paras: ['Botox Cosmetic (onabotulinumtoxinA) is a prescription medicine injected into facial muscles to temporarily soften certain lines. A licensed medical professional will examine me and decide whether it is appropriate for me. Results are temporary and usually last a few months, so repeat treatment is needed to maintain them. Some treatment areas may be off-label, and my provider will explain this.'] },
      { id: 'i_warning', title: 'Important safety warning', paras: ['<strong>The effects of botulinum toxin may spread from the injection site and cause serious symptoms hours to weeks after injection.</strong> These can include muscle weakness, double or blurred vision, drooping eyelids, trouble speaking, loss of bladder control, and trouble breathing or swallowing, which can be life-threatening. If I have any of these symptoms, I will get medical help right away.'] },
      { id: 'i_effects', title: 'Common side effects', paras: ['Possible side effects include pain, swelling, redness or bruising at the injection sites, headache, flu-like symptoms, drooping eyelid or brow, uneven results, dry eyes, and an unexpected facial expression. Most are temporary but may last until the treatment wears off.'] },
      { id: 'i_aftercare', title: 'Before and after treatment', paras: ['I have told my provider about all medicines, supplements and prior injections, because some can affect results or raise the risk of side effects. I will follow the aftercare instructions I am given. Because Botox can cause muscle weakness or vision changes, I will not drive or do anything risky if these occur.'] },
      noGuarantee('Botox')
    ],
    legal: legal('Botox treatment')
  };

  window.OXY_DRIPS = { postop: 'Healing Post-Op IV Kit', immunity: 'Immunity IV Kit', recovery: 'Recovery and Performance IV Kit', timeless: 'Timeless IV Kit', brainstorm: 'Brainstorm IV Kit', nad: 'NAD+ Low Concentration' };
  // Cancellation policy: the last initialed section on every form.
  var cancellation = { id: 'i_cancel', title: 'Cancellation and no-show policy', paras: [
    'To respect everyone’s time and keep appointments available, OxyLux Solutions has the following policy:',
    '&bull; Cancellations or rescheduling must be made at least <strong>24 hours</strong> before my appointment.',
    '&bull; If I cancel or reschedule less than 24 hours before my appointment, a <strong>$50 fee</strong> will be charged.',
    '&bull; If I do not show up for my appointment without prior notice, a <strong>$50 fee</strong> will be charged.',
    '&bull; Exceptions are considered only for emergencies, and I will tell OxyLux as soon as possible.',
    'To cancel or reschedule, I will call (305) 357-6594. I have read and agree to this policy, and I agree to pay these fees when they apply.'
  ] };
  [hbot, iv, postsurgical, peptide, weight, venus, prp, botox].forEach(function (s) { s.acks.push(cancellation); });

  window.OXY_SERVICES = [hbot, iv, postsurgical, peptide, weight, venus, prp, botox];
})();
