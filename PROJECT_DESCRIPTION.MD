# ✅ **PROJECT DESCRIPTION**

## **bytePrep:**

**DSA Micro-Learning Mobile Web App (MVP)**

---

## **Purpose / Vision**

This project is a **hyper-casual, mobile-first web application** that helps users learn **Data Structures & Algorithms (DSA)** in **byte-sized screens**.
The mission is to replace doom-scrolling with meaningful micro-learning.

This is an **MVP**, so it must remain:

* Frontend-only
* Static
* Simple
* Fast

All content is generated from **static JSON files**.
No backend, no user accounts, no database.

---

## **Technology Stack**

* **Next.js (latest app router)**
* **Tailwind CSS**
* **ShadCN UI**
* **React Swipe (or similar)** for tab-swiping
* **Static JSON files** for chapter/topic content

---

## **Core Concept**

Each **topic** is displayed as a **single mobile-first page** that has several **swipeable tabs**, such as:

1. Concept (default)
2. Pseudocode
3. Examples (all variants)
4. JavaScript solutions + time/space complexity
5. Real FAANG interview questions
6. Tips & optimizations

Users can swipe left/right to change tabs.

Each topic must be **short**, **concise**, and fit within a single mobile screen per tab.

---

## **App Flow**

1. **Contents Page**

   * Lists all DSA patterns.
   * Each pattern expands into difficulty levels.
   * Each difficulty contains multiple topics.

2. **Topic Page**

   * Shows **Concept** tab by default.
   * Includes **horizontal swipe** to navigate between tabs.
   * Includes **footer navigation**:

     * Previous topic
     * Contents
     * Next topic

3. **Static Routing**

   * Path format:

     ```
     /[pattern]/[difficulty]/[topicId]
     ```

Everything is static and pre-rendered.

---

## **Content Storage Structure (Important)**

All learning content lives under:

```
/data/patterns/
```

Each pattern file is a JSON file structured as follows:

```json
{
  "pattern": "Sliding Window",
  "difficulty": "Intermediate",
  "topics": [
    {
      "id": "longest-substring-without-repeating",
      "title": "Longest Substring Without Repeating Characters",
      "tabs": {
        "concept": "Short explanation...",
        "pseudocode": "clear pseudocode...",
        "examples": [
          {
            "input": "abcabcbb",
            "output": 3,
            "explanation": "..."
          }
        ],
        "javascript": {
          "variants": [
            {
              "code": "function...",
              "time": "O(n)",
              "space": "O(n)"
            }
          ]
        },
        "faang": [
          "LeetCode 3",
          "Meta interview question on sliding window"
        ],
        "tips": [
          "Use a hashmap for last seen index.",
          "Do not reset window; move left pointer."
        ]
      }
    }
  ]
}
```

---

## **AI Assistant Expectations (Cursor/VSCode AI Guidance)**

### AI Should:

* Generate new JSON pattern files following the exact schema.
* Generate React components consistent with Next.js + ShadCN UI.
* Maintain strict mobile-first design.
* Keep topic explanations short (byte-sized).
* Ensure no tab content overflows the screen unnecessarily.
* Handle swipe gesture logic cleanly.
* Use static imports for JSON reading (no API calls).

### AI Must Not:

* Add backend code
* Add authentication logic
* Add database integration
* Introduce non-static content
* Overcomplicate the UI
* Produce explanations outside JSON structure when generating content

---

## **Design Principles**

* **Minimalist**, **clean**, **mobile-first**
* ShadCN UI defaults, lightly customized
* Smooth swipe navigation
* Zero friction: no signup, no personalization for MVP

---

## **Future Features (Not Included in MVP)**

AI should NOT build these yet, only leave room for future expansion:

* Authentication
* User progress tracking
* Streaks, gamification
* Analytics
* System design & behavioral rounds
* AI explanations & quizzes
* Personalized learning paths

---

## **Goal for AI Coding Agents**

Use this description to:

* Understand the architecture
* Maintain consistency
* Generate new chapters easily
* Build scalable UI components
* Avoid unwanted complexity
* Keep the codebase extremely clean
