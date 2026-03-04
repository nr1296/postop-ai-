import { ParsedDocument } from './types';

/**
 * Mock discharge paper data for development/demo purposes
 * Simulates a stroke discharge packet
 */
export const mockDischargeDocument: ParsedDocument = {
  fileName: 'Stroke-Discharge-Packet-Demo.pdf',
  totalPages: 45,
  fullText: '(Full text would be here...)',
  sections: [
    {
      id: 'section-0',
      title: 'Discharge Summary',
      content: `PATIENT: John Doe
DATE OF ADMISSION: January 15, 2024
DATE OF DISCHARGE: January 22, 2024
DIAGNOSIS: Acute Ischemic Stroke (Left MCA Territory)

HOSPITAL COURSE:
Mr. Doe is a 68-year-old male who presented to the emergency department with sudden onset of right-sided weakness and speech difficulties. CT scan confirmed acute ischemic stroke in the left middle cerebral artery territory. Patient received IV tPA within the therapeutic window.

During hospitalization, patient showed gradual improvement in motor function and speech. Physical therapy, occupational therapy, and speech therapy were initiated. Blood pressure management was optimized, and antiplatelet therapy was started.

DISCHARGE CONDITION:
Patient is alert and oriented. Right arm strength 4/5, right leg strength 4+/5. Speech shows mild expressive aphasia with good comprehension. Patient is ambulatory with assistance.

DISCHARGE MEDICATIONS:
- Aspirin 325mg daily
- Atorvastatin 80mg daily
- Lisinopril 10mg daily
- Metformin 1000mg twice daily

FOLLOW-UP:
Neurology clinic in 2 weeks
Primary care in 1 week
Continue outpatient therapy`,
      summary: `**What Happened During Your Hospital Stay:**
You came to the hospital because you had a stroke - this means blood flow was blocked to part of your brain. The doctors gave you clot-busting medicine (tPA) quickly, which helped. You spent a week in the hospital getting stronger with therapy.

**Your Current Condition:**
You're doing better! Your right arm and leg are stronger now, and your speech is improving. You can walk with help.

**What You Need to Do:**
- Take your medications every day as prescribed
- Continue with therapy appointments
- See your neurologist in 2 weeks
- See your primary doctor in 1 week

**Important:** If you have sudden weakness, trouble speaking, or severe headache - call 911 immediately.`,
      pageNumbers: [1, 2, 3],
      startPage: 1,
      endPage: 3,
    },
    {
      id: 'section-1',
      title: 'Medications',
      content: `DISCHARGE MEDICATIONS:

1. ASPIRIN 325mg
   Take 1 tablet by mouth once daily
   Purpose: Prevents blood clots and another stroke
   Do not stop without talking to your doctor

2. ATORVASTATIN (Lipitor) 80mg
   Take 1 tablet by mouth once daily at bedtime
   Purpose: Lowers cholesterol to prevent future strokes
   May cause muscle aches - report to doctor

3. LISINOPRIL 10mg
   Take 1 tablet by mouth once daily in the morning
   Purpose: Controls blood pressure
   May cause dizziness when standing up

4. METFORMIN 1000mg
   Take 1 tablet by mouth twice daily with meals
   Purpose: Controls blood sugar (diabetes)
   Take with food to avoid stomach upset

IMPORTANT NOTES:
- Do NOT stop any medication without talking to your doctor first
- Set up a pill organizer to help remember doses
- If you miss a dose, take it as soon as you remember unless it's almost time for the next dose
- Keep a list of all medications with you at all times`,
      summary: `**Your Daily Medications:**

**Morning:**
- Aspirin (325mg) - Prevents blood clots
- Lisinopril (10mg) - Controls blood pressure
- Metformin (1000mg) with breakfast - Controls blood sugar

**Bedtime:**
- Atorvastatin (80mg) - Lowers cholesterol

**Lunch:**
- Metformin (1000mg) with meal - Controls blood sugar

**Very Important:**
- Don't skip doses - these medications prevent another stroke
- Never stop taking these without asking your doctor first
- Use a pill organizer to stay organized
- Tell all your doctors about these medications

**Watch For:**
- Unusual bleeding or bruising (aspirin)
- Muscle pain (atorvastatin)
- Dizziness when standing (lisinopril)
- Stomach upset (metformin - take with food)`,
      pageNumbers: [4, 5],
      startPage: 4,
      endPage: 5,
    },
    {
      id: 'section-2',
      title: 'Warning Signs of Another Stroke',
      content: `RECOGNIZING STROKE: ACT F.A.S.T.

F - FACE DROOPING
Does one side of the face droop or is it numb? Ask the person to smile. Is the person's smile uneven?

A - ARM WEAKNESS
Is one arm weak or numb? Ask the person to raise both arms. Does one arm drift downward?

S - SPEECH DIFFICULTY
Is speech slurred? Is the person unable to speak or hard to understand? Ask the person to repeat a simple sentence.

T - TIME TO CALL 911
If someone shows any of these symptoms, even temporarily, call 911 immediately. Note the time symptoms first appeared.

OTHER WARNING SIGNS:
- Sudden severe headache with no known cause
- Sudden trouble seeing in one or both eyes
- Sudden trouble walking, dizziness, loss of balance or coordination
- Sudden confusion or trouble understanding
- Sudden numbness or weakness of face, arm, or leg (especially on one side)

WHAT TO DO:
1. Call 911 IMMEDIATELY - do not drive yourself
2. Note the time symptoms started
3. Stay calm and lie down if dizzy
4. Do not eat or drink anything
5. Bring your medication list to the hospital

TIME IS BRAIN: Every minute counts. Faster treatment means better recovery.`,
      summary: `**How to Spot a Stroke - Remember "F.A.S.T.":**

**F = Face:** Does one side of your face droop? Try smiling in a mirror.

**A = Arm:** Is one arm weak? Try raising both arms - does one drift down?

**S = Speech:** Is your speech slurred or confusing? Try saying a simple sentence.

**T = Time to call 911!** If you have ANY of these signs, call 911 RIGHT AWAY.

**Other Warning Signs:**
- Sudden bad headache
- Can't see well in one or both eyes
- Trouble walking or feeling dizzy
- Sudden confusion
- Numbness on one side of your body

**What to Do if Symptoms Happen:**
1. **Call 911 immediately** - don't wait!
2. Tell them what time the symptoms started
3. Don't drive yourself
4. Don't eat or drink
5. Bring your medication list

**Remember:** Getting to the hospital fast can save your life and prevent permanent damage!`,
      pageNumbers: [6, 7, 8],
      startPage: 6,
      endPage: 8,
    },
    {
      id: 'section-3',
      title: 'Follow-Up Appointments',
      content: `SCHEDULED APPOINTMENTS:

1. PRIMARY CARE PHYSICIAN
   Dr. Sarah Johnson
   Bright Health Clinic
   123 Main Street, Suite 200
   Phone: (555) 123-4567
   Date: January 29, 2024 at 10:00 AM
   Purpose: Check blood pressure, review medications, general check-up

2. NEUROLOGY CLINIC
   Dr. Michael Chen, Neurologist
   City Hospital Neurology Center
   456 Medical Plaza, 3rd Floor
   Phone: (555) 234-5678
   Date: February 5, 2024 at 2:30 PM
   Purpose: Stroke follow-up, assess recovery progress

3. PHYSICAL THERAPY
   Rehab Solutions Physical Therapy
   789 Wellness Drive
   Phone: (555) 345-6789
   Starting: January 24, 2024
   Schedule: 3 times per week for 6 weeks
   Purpose: Improve strength and mobility in right arm and leg

4. OCCUPATIONAL THERAPY
   Rehab Solutions Occupational Therapy
   789 Wellness Drive
   Phone: (555) 345-6789
   Starting: January 24, 2024
   Schedule: 2 times per week for 6 weeks
   Purpose: Help with daily activities like dressing, cooking, bathing

5. SPEECH THERAPY
   Communication Center
   321 Health Avenue
   Phone: (555) 456-7890
   Starting: January 25, 2024
   Schedule: 2 times per week for 8 weeks
   Purpose: Improve speech and communication skills

IMPORTANT REMINDERS:
- Write all appointments on a calendar
- Arrange transportation ahead of time
- Bring your medication list to every appointment
- Call if you need to reschedule - don't skip appointments
- Keep a notebook to write down questions for your doctors`,
      summary: `**Your Upcoming Appointments:**

**Week 1 (Starting Jan 24):**
- **Physical Therapy** starts - 3 times per week
  - Rehab Solutions: (555) 345-6789
  - Helps strengthen your right arm and leg

- **Occupational Therapy** starts - 2 times per week
  - Rehab Solutions: (555) 345-6789
  - Helps with daily tasks like dressing and cooking

- **Speech Therapy** starts Jan 25 - 2 times per week
  - Communication Center: (555) 456-7890
  - Helps improve your speech

**Primary Care Visit - Jan 29:**
- Dr. Sarah Johnson: (555) 123-4567
- 10:00 AM at Bright Health Clinic
- Will check your blood pressure and medications

**Neurology Visit - Feb 5:**
- Dr. Michael Chen: (555) 234-5678
- 2:30 PM at City Hospital
- Will check how you're recovering from the stroke

**Important Tips:**
- Mark all appointments on your calendar
- Arrange rides ahead of time
- Always bring your medication list
- Keep a list of questions for your doctors
- Don't skip appointments - they're crucial for your recovery!`,
      pageNumbers: [9, 10, 11],
      startPage: 9,
      endPage: 11,
    },
    {
      id: 'section-4',
      title: 'Activity and Exercise Guidelines',
      content: `ACTIVITY RESTRICTIONS AND RECOMMENDATIONS:

WHAT YOU CAN DO:
- Walk short distances with assistance
- Light household activities (folding laundry, light dusting)
- Gentle stretching exercises as shown by physical therapist
- Use assistive devices (walker, cane) as recommended
- Shower with shower chair and grab bars

WHAT TO AVOID (for next 4-6 weeks):
- Driving (until cleared by neurologist)
- Heavy lifting (nothing over 10 pounds)
- Climbing stairs alone
- Operating heavy machinery
- Swimming or soaking in bathtub (shower only)
- Drinking alcohol
- Smoking (quit permanently)

EXERCISE RECOMMENDATIONS:
1. Walking Program:
   - Start with 5-10 minutes, 2-3 times daily
   - Gradually increase as tolerated
   - Always have someone with you
   - Use walker or cane as needed
   - Rest if you feel tired

2. Range of Motion Exercises:
   - Perform exercises taught by physical therapist
   - Do them 2-3 times daily
   - Focus on right arm and leg
   - Don't push through pain

3. Balance Exercises:
   - Practice standing with support
   - Work with physical therapist on balance activities
   - Have someone nearby for safety

FATIGUE MANAGEMENT:
- Rest when tired - fatigue is normal after stroke
- Take short naps during the day
- Pace yourself - don't try to do too much
- Plan activities during your high-energy times
- Ask for help when needed

SAFETY TIPS:
- Remove tripping hazards (rugs, cords)
- Install grab bars in bathroom
- Use non-slip mats
- Keep frequently used items within easy reach
- Wear sturdy, non-slip shoes`,
      summary: `**What You Can Do:**
- Walk short distances with help
- Light housework (folding clothes, light cleaning)
- Gentle exercises your physical therapist shows you
- Take showers (use a shower chair for safety)

**What NOT to Do (for 4-6 weeks):**
- ❌ Don't drive (until doctor says OK)
- ❌ Don't lift anything heavy (over 10 pounds)
- ❌ Don't climb stairs alone
- ❌ Don't drink alcohol
- ❌ Don't smoke (quit for good!)

**Daily Exercise Plan:**
1. **Walking:** 5-10 minutes, 2-3 times a day
   - Always have someone with you
   - Use your walker or cane
   - Rest when tired

2. **Stretching:** Do the exercises your therapist taught you
   - 2-3 times per day
   - Focus on your right arm and leg

3. **Balance Practice:** With your physical therapist
   - Have someone nearby for safety

**Managing Tiredness:**
- It's normal to feel very tired after a stroke
- Take naps when you need to
- Don't push yourself too hard
- Ask for help!

**Safety at Home:**
- Remove rugs and cords that could trip you
- Install grab bars in the bathroom
- Wear good, non-slip shoes
- Keep things you use often within easy reach`,
      pageNumbers: [12, 13, 14],
      startPage: 12,
      endPage: 14,
    },
    {
      id: 'section-5',
      title: 'Diet and Nutrition',
      content: `DIETARY RECOMMENDATIONS:

HEART-HEALTHY DIET (to prevent another stroke):

FOODS TO EAT MORE:
- Fruits and vegetables (5-7 servings daily)
  - Fresh, frozen, or canned (low sodium)
  - Variety of colors

- Whole grains
  - Brown rice, whole wheat bread, oatmeal, quinoa

- Lean proteins
  - Fish (especially salmon, tuna) 2-3 times per week
  - Chicken without skin
  - Beans and lentils
  - Limited red meat

- Healthy fats
  - Olive oil, avocado, nuts
  - Limit butter and cream

- Low-fat dairy
  - Skim or 1% milk, low-fat yogurt

FOODS TO LIMIT OR AVOID:
- Sodium (salt): Less than 2000mg per day
  - Avoid processed foods, canned soups, frozen dinners
  - Don't add salt at the table
  - Read nutrition labels

- Saturated fats: Less than 7% of calories
  - Limit fatty meats, full-fat dairy, fried foods

- Added sugars: Less than 25g per day
  - Limit sodas, candy, baked goods
  - Choose water or unsweetened beverages

MEAL PLANNING TIPS:
- Fill half your plate with vegetables
- Make a quarter of your plate whole grains
- Make a quarter of your plate lean protein
- Choose low-fat dairy
- Drink plenty of water (6-8 glasses daily)

MANAGING DIABETES:
- Count carbohydrates at each meal
- Eat meals at regular times
- Don't skip meals
- Monitor blood sugar as directed
- Work with dietitian if needed

SWALLOWING PRECAUTIONS:
- Sit upright while eating
- Take small bites
- Chew thoroughly
- Don't talk while chewing
- Stay upright 30 minutes after eating
- If coughing or choking occurs, tell your doctor`,
      summary: `**Your Heart-Healthy Diet Plan:**

**Eat MORE of These:**
- 🍎 Fruits and vegetables (fill half your plate!)
- 🍚 Whole grains (brown rice, whole wheat bread, oatmeal)
- 🐟 Fish 2-3 times a week (salmon, tuna are great)
- 🍗 Chicken without skin
- 🫘 Beans and lentils
- 🥑 Healthy fats (olive oil, avocado, nuts)

**Eat LESS of These:**
- 🧂 Salt (under 2000mg per day)
  - Avoid canned soups, frozen dinners
  - Don't add salt to your food
  - Check labels!

- 🍔 Fatty meats and fried foods
- 🍰 Sugary foods (candy, soda, baked goods)
- 🧈 Butter and cream

**Easy Meal Guide:**
Make your plate:
- Half vegetables
- Quarter whole grains
- Quarter lean protein
- Side of low-fat dairy

**For Your Diabetes:**
- Eat meals at the same times each day
- Don't skip meals
- Check your blood sugar as directed
- Count your carbs

**Eating Safely:**
- Sit up straight while eating
- Take small bites and chew well
- Don't talk while chewing
- Stay sitting up for 30 minutes after eating

**Drink:** 6-8 glasses of water daily!`,
      pageNumbers: [15, 16, 17],
      startPage: 15,
      endPage: 17,
    },
    {
      id: 'section-6',
      title: 'Risk Factors and Prevention',
      content: `STROKE RISK FACTORS:

YOU CAN CONTROL THESE:
1. High Blood Pressure (Hypertension)
   - YOUR BIGGEST RISK
   - Take medications as prescribed
   - Check blood pressure regularly
   - Target: Less than 140/90 (may be lower - ask your doctor)

2. High Cholesterol
   - Take statin medication daily
   - Follow heart-healthy diet
   - Target LDL: Less than 70 mg/dL

3. Diabetes
   - Keep blood sugar controlled
   - Take medications as prescribed
   - Monitor blood sugar levels
   - Target A1C: Less than 7%

4. Smoking
   - QUIT NOW - smoking doubles stroke risk
   - Call 1-800-QUIT-NOW for help
   - Ask doctor about medications to help quit
   - Avoid secondhand smoke

5. Physical Inactivity
   - Aim for 30 minutes activity most days
   - Start slowly and build up
   - Physical therapy will help

6. Obesity
   - Target: BMI less than 25
   - Focus on healthy diet and exercise
   - Lose weight gradually (1-2 pounds per week)

7. Excessive Alcohol
   - Limit to 1 drink per day (women) or 2 drinks per day (men)
   - Better to avoid completely while recovering

FACTORS YOU CANNOT CONTROL:
- Age (risk increases with age)
- Family history
- Previous stroke or TIA
- Gender (men higher risk)
- Race (African Americans higher risk)

PREVENTING ANOTHER STROKE:
1. Take ALL medications exactly as prescribed
2. Keep all follow-up appointments
3. Control blood pressure, cholesterol, blood sugar
4. Quit smoking permanently
5. Eat a heart-healthy diet
6. Exercise regularly (as cleared by doctor)
7. Manage stress
8. Recognize warning signs and act FAST

YOUR PERSONAL RISK FACTORS:
✓ High blood pressure
✓ High cholesterol
✓ Diabetes
✓ Previous stroke

MONITORING AT HOME:
- Check blood pressure daily (keep a log)
- Monitor blood sugar as directed
- Weigh yourself weekly
- Keep medication log
- Bring all logs to doctor appointments`,
      summary: `**What Increases Your Risk of Another Stroke:**

**Things You CAN Control:**

1. **High Blood Pressure** - YOUR BIGGEST RISK!
   - Take your blood pressure pills every day
   - Check your blood pressure daily
   - Goal: Under 140/90

2. **High Cholesterol**
   - Take your statin pill daily
   - Eat healthy foods
   - Goal: LDL under 70

3. **Diabetes**
   - Take your diabetes medicine
   - Check your blood sugar
   - Goal: A1C under 7%

4. **Smoking** - QUIT NOW!
   - Smoking doubles your stroke risk
   - Call 1-800-QUIT-NOW for free help
   - Ask your doctor about quit-smoking medications

5. **Not Exercising**
   - Try to be active 30 minutes most days
   - Your physical therapy will help with this

6. **Being Overweight**
   - Follow your healthy eating plan
   - Lose weight slowly (1-2 pounds per week)

7. **Drinking Too Much Alcohol**
   - Best to avoid while recovering

**Your Stroke Prevention Plan:**
✅ Take all your medications every day
✅ Go to all your doctor appointments
✅ Check your blood pressure daily
✅ Eat healthy foods
✅ Exercise as your doctor says is OK
✅ NEVER smoke again
✅ Know the warning signs (F.A.S.T.)

**Track at Home:**
- Blood pressure (daily)
- Blood sugar (as directed)
- Weight (weekly)
- Bring your tracking logs to doctor visits

**Remember:** You've already had one stroke. Following this plan can prevent another one!`,
      pageNumbers: [18, 19, 20],
      startPage: 18,
      endPage: 20,
    },
  ],
};
