# Functional Specification

## 1. Project Vision
This product aims to break down the barriers of breed recognition through a fun and engaging gamified experience. It helps potential dog adopters better understand different breeds’ characteristics (e.g., temperament, exercise needs, care complexity) before making adoption decisions, enabling them to find the best companion for their lifestyle and reducing difficulties caused by insufficient understanding.

---

## 2. Feature Specifications

### Feature 1: Random Breed Quiz (The Quiz Loop)
**Goal (目標)**
Through quick, low-pressure quiz loops, spark users’ curiosity and build a subconscious association between dog appearances and their breed names.

**Behavior Flow**
1. **Question Selection (Purely Random)**:
   - The system selects a breed at random from the database. It does **not** prioritize unseen breeds (pure random distribution).
2. **Distractor Logic (Progressive Difficulty)**:
   - **Early Stage**: Distractors are chosen completely randomly (e.g., Chihuahua vs. Great Dane).
   - **Advanced Stage**: As the user progresses, distractors utilize visually similar breeds (e.g., showing a Shiba Inu with Akita as a distractor) to increase challenge.
3. **Question Display**:
   - The system displays the high-resolution photo and the generated options.
4. **User Response**:
   - The user clicks on one of the options.
5. **Immediate Feedback**:
   - The system immediately indicates correctness.
     - If correct: Positive visual feedback.
     - If incorrect: Highlight the wrong choice and emphasize the correct answer.
6. **Deep Dive Access**:
   - User can click the photo or a "Learn More" button to view the **Dog Detail View**.
   - **Navigation Rule**: When returning from the Detail View, the user is brought back to this **Feedback State** (not the next question), allowing them to review the options again.
7. **Continue Quiz**:
   - Users can select "Next Question" to quickly proceed to another quiz loop.

**Data Attributes (Conceptual Data Model)**
- **Quiz Session**: A single quiz session.
- **Question Image**: The high-quality image used for the question.
- **Options**: List of options (1 correct answer + 3 distractors).
- **Feedback State**: Indicator of correctness.

---

### Feature 2: Dog Detail View
**Goal (目標)**
Provide practical decision-making information for potential adopters rather than purely academic biological classification, helping users evaluate whether a breed fits their lifestyle.

**Behavior Flow**
1. **Information Presentation**：
   - Upon entering the page, the user sees the breed name and representative photo.
   - Information should be layered, prioritizing key indicators affecting adoption decisions.
2. **Decision Metrics (Combined Representation)**:
   - Presented with both a visual scale and descriptive context for clarity and comparison.
     - **Energy Level**: A visual bar (1-5) AND a descriptive label (e.g., "Needs 2+ hours activity/day").
     - **Temperament**: Key trait tags (e.g., #Clingy #GuardDog) plus a detailed visual chart if applicable.
     - **Care Complexity**: Star rating (1-5) combined with specific maintenance notes (e.g., "Daily Brushing").
     - **Social Affinity**: Friendliness toward strangers or children.
3. **Detailed Data**：
   - Height and weight ranges (male vs female).
   - Expected lifespan.
   - Short description summarizing breed history or unique traits.

**Data Attributes (Conceptual Data Model)**
- **Breed Identity**: Name and aliases.。
- **Visuals**: Representative photo collection.。
- **Temperament Tags**: List of temperament tags.。
- **Energy Level**: Numeric or categorical rating (e.g., Couch Potato vs. Hyperactive).
- **Care Complexity**: Composite care difficulty index.
- **Physical Stats**: Height and weight range.
- **Social Rating**: Friendliness toward humans/dogs.

---

### Feature 3: Discovery & Progress
**Goal**
Provide users with a sense of achievement, encouraging continuous engagement to unlock more breed knowledge and track how many dogs they have “discovered.”

**Behavior Flow**
1. **Account Strategy (Guest Mode Only)**:
   - No login or sign-up required.
   - Progress is stored locally on the user's device/browser.
2. **Progress Dashboard**:
   - Users can view their current discovery progress at any time (e.g., "12/50 breeds discovered").
2. **Breed Status Overview**：
   - Display all breeds in a list or grid view:
   - **Unseen**：Shown as silhouettes or grayscale to maintain mystery.
   - **Seen**：Display in full color.
   - **Mastered**(optional): If a user repeatedly answers correctly for a breed, award a special badge (e.g., crown) indicating expertise.

**Data Attributes (Conceptual Data Model)**
- **User Progress**: Individual learning record.
- **Breed Status**:
  - *Unseen*: Not yet encountered in quizzes.
  - *Seen*: Encountered in quizzes.
  - *Mastered*: Correctly answered enough times to achieve mastery.
