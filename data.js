// BrickByBrick — 8-Week (40-Session) Zero-AI Coding Foundation Curriculum
// Designed for 45-60m/day (5 days/wk) + 20m Streak-Saver Mode

window.ROADMAP_DATA = {
  phases: [
    {
      id: 1,
      weeks: "Weeks 1–2 (Days 1–10)",
      title: "Phase 1: Cold Syntax & Mental Tracing",
      goal: "Write variables, loops, arrays, strings, and functions from a blank file without autocomplete or AI.",
      whyItMatters: "2nd-sem exams punish small off-by-one and loop bugs. Freelance bug-fixing starts with reading code accurately line-by-line.",
      color: "am",
      checkpoint: {
        title: "Phase 1 Boss Gate (End of Week 2)",
        rule: "Pass 3 problems in a row COLD (blank file, no AI, no syntax lookup after first 2 mins) before unlocking Phase 2.",
        tasks: [
          "Write a function cold that reverses a string or int array IN-PLACE using two indices (no built-in reverse).",
          "Write a function cold that counts frequency of vowels or digits in a string and handles empty strings safely.",
          "Hand-trace a nested for-loop on paper and predict exact loop counter values at termination (including i after i < n fails)."
        ]
      }
    },
    {
      id: 2,
      weeks: "Weeks 3–4 (Days 11–20)",
      title: "Phase 2: Memory, Pointers & Decomposition",
      goal: "Master pass-by-value vs. reference/pointers, structs/classes, and breaking messy specs into clean helper functions.",
      whyItMatters: "Directly prepares you for heavy C/C++ & OOP/Systems coursework while teaching you how to structure real client features cleanly.",
      color: "glycolic",
      checkpoint: {
        title: "Phase 2 Boss Gate (End of Week 4)",
        rule: "Draw the stack/heap diagram on paper AND code all 3 tasks cold without segfaults or mutation bugs.",
        tasks: [
          "C++: Write swap(int* a, int* b) and updateStruct(Item& it) cold; Python: Fix a mutable default / list aliasing bug and explain object IDs.",
          "Model a Cafe OrderItem struct/class (name, qty, unitCentavos) and write 3 clean helper functions: validateItem, computeSubtotal, applyDiscount.",
          "Parse a messy CSV line ('Latte, 2, 145.50') into typed fields cold with input validation."
        ]
      }
    },
    {
      id: 3,
      weeks: "Weeks 5–6 (Days 21–30)",
      title: "Phase 3: Core DSA & Paper Dry-Runs",
      goal: "Hand-trace and re-implement Linked Lists, Stacks, Queues, Hash Maps, Recursion, and Sorting cold.",
      whyItMatters: "Turns scary CS exam questions into mechanical pointer/state steps you can visualize on paper in 60 seconds.",
      color: "rest",
      checkpoint: {
        title: "Phase 3 Boss Gate (End of Week 6)",
        rule: "Draw every pointer change on paper BEFORE typing a single line of code. 3 cold passes required.",
        tasks: [
          "Implement singly Linked List insertAtHead, insertAtTail, and deleteByValue cold without losing head or leaking/orphaning nodes.",
          "Use a Stack to validate balanced brackets '({[]})' AND a Hash Map to find the first non-repeating item in O(n).",
          "Trace a recursive function call tree (e.g., binary search or merge step) showing exact call stack depth and return order."
        ]
      }
    },
    {
      id: 4,
      weeks: "Weeks 7–8 (Days 31–40)",
      title: "Phase 4: Real Project Bricks & Income Readiness",
      goal: "Ship real validation, state, and business-logic modules cold inside your own apps (POS / PWAs) + light Easy LeetCode.",
      whyItMatters: "Bridges academic mastery into money-making skills: shipping reliable cart math, offline sync logic, and clean bug-free modules.",
      color: "rinse",
      checkpoint: {
        title: "Phase 4 Graduation Gate (End of Week 8)",
        rule: "Ship 2 real features into your own codebase 100% cold with self-written tests.",
        tasks: [
          "Build & test a complete POS Cart / Receipt Calculator module (discounts, VAT, change breakdown, invalid qty guards) 100% cold.",
          "Build & test an idempotent Offline Queue / Sync deduplicator function cold (so double-taps never double-charge).",
          "Solve 2 unseen Easy array/hashmap problems cold within 25 minutes each while explaining time & space complexity."
        ]
      }
    }
  ],

  days: [
    // ==================== PHASE 1: WEEKS 1-2 (DAYS 1-10) ====================
    {
      day: 1, week: 1, phase: 1,
      title: "Integer Division, Modulo & Types",
      trace: {
        prompt: "What does this print? Watch integer division carefully.",
        cpp: "int bill = 250;\nint people = 4;\ndouble each = bill / people;\ncout << each << \" \" << (bill % people);",
        py: "bill = 250\npeople = 4\neach = bill // people\nprint(each, bill % people)",
        expected: "62 2",
        explanation: "In C++, bill / people divides two ints FIRST (250 / 4 = 62), then stores 62 into double! Remainder 250 % 4 is 2."
      },
      drill: {
        title: "CS50x 'Half' — Bill, Tax & Tip Split",
        cppTask: "Write double half(double bill, double taxPercent, int tipPercent) cold from a blank .cpp file. Watch int vs double division!",
        pyTask: "Write def half(bill: float, tax_percent: float, tip_percent: int) -> float cold from a blank .py file. Round to 2 decimals cleanly.",
        url: "https://cs50.harvard.edu/x/psets/1/",
        streakSaver: "Write a 6-line snippet that converts total seconds (e.g. 3672) into hours, minutes, and seconds using / and %."
      },
      checkQuestion: "Why does `int a = 5; double x = a / 2;` give `2.0` instead of `2.5` in C++?"
    },
    {
      day: 2, week: 1, phase: 1,
      title: "Conditionals & Guard Clauses",
      trace: {
        prompt: "What gets printed when score = 85?",
        cpp: "int score = 85;\nif (score >= 60) cout << \"D\";\nelse if (score >= 80) cout << \"B\";\nelse cout << \"F\";",
        py: "score = 85\nif score >= 60:\n    print('D')\nelif score >= 80:\n    print('B')\nelse:\n    print('F')",
        expected: "D",
        explanation: "Order of conditions matters! Because 85 >= 60 is checked first and is true, the else-if branch is skipped completely."
      },
      drill: {
        title: "Exercism: Leap Year & Guard Clauses",
        cppTask: "Solve 'Leap' on Exercism C++ cold. Try writing it with clean early-return guard clauses instead of deep nested ifs.",
        pyTask: "Solve 'Leap' on Exercism Python cold using early-return guard clauses (no 3-level nested ifs).",
        url: "https://exercism.org/",
        streakSaver: "Write isLeapYear(year) cold on paper/editor and test 1900 (false), 2000 (true), 2024 (true), 2026 (false)."
      },
      checkQuestion: "Why did 1900 fail the leap year test even though 1900 % 4 == 0?"
    },
    {
      day: 3, week: 1, phase: 1,
      title: "Loop Boundaries & Off-By-One Bugs",
      trace: {
        prompt: "What is printed at the end: `sum` and final `i`?",
        cpp: "int sum = 0, i = 1;\nfor (i = 1; i <= 4; i++) {\n    sum += i;\n}\ncout << sum << \" \" << i;",
        py: "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total, i)",
        expected: "C++: 10 5 | Python: 10 4",
        explanation: "In C++, i increments to 5, then i <= 4 fails, so i is 5 after the loop. In Python, range(1,5) yields 1,2,3,4 and leaves i at 4."
      },
      drill: {
        title: "CS50x 'Prime' + Exercism 'Raindrops'",
        cppTask: "Write bool isPrime(int n) cold (handle n <= 1!) and print all primes between min and max. Then do Exercism 'Raindrops'.",
        pyTask: "Write def is_prime(n: int) -> bool cold (handle n <= 1!) and print all primes in [low, high]. Then do Exercism 'Raindrops'.",
        url: "https://exercism.org/",
        streakSaver: "Write isPrime(n) cold and manually trace n=1, n=2, n=9, n=13."
      },
      checkQuestion: "What happens to your isPrime(n) function if someone passes n = 1 or n = 0?"
    },
    {
      day: 4, week: 1, phase: 1,
      title: "1D Arrays / Lists & Accumulators",
      trace: {
        prompt: "Predict the final value of `best`.",
        cpp: "int arr[4] = {-12, -5, -20, -8};\nint best = 0;\nfor (int i = 0; i < 4; i++) {\n    if (arr[i] > best) best = arr[i];\n}\ncout << best;",
        py: "arr = [-12, -5, -20, -8]\nbest = 0\nfor x in arr:\n    if x > best:\n        best = x\nprint(best)",
        expected: "0",
        explanation: "Classic exam bug! Initializing `best = 0` fails when all numbers are negative. Initialize `best = arr[0]` instead."
      },
      drill: {
        title: "Cold Min, Max, Second-Largest (Single Pass)",
        cppTask: "Write a function cold that finds the SECOND largest distinct number in an int array in ONE loop (no sorting!). Test duplicates & negatives.",
        pyTask: "Write a function cold that finds the SECOND largest distinct number in a list in ONE loop (no sorted() or max()!). Test duplicates & negatives.",
        url: "https://pythontutor.com/",
        streakSaver: "Fix the negative-array max finder cold and test it on [-10, -3, -99] and [5]."
      },
      checkQuestion: "What if the array is `[7, 7, 7]` when looking for the second largest distinct value?"
    },
    {
      day: 5, week: 1, phase: 1,
      title: "Week 1 Mini-Boss: Strings & ASCII / Char Math",
      trace: {
        prompt: "What does this output?",
        cpp: "string s = \"Abc9\";\nint cnt = 0;\nfor (int i = 0; i < (int)s.size(); i++) {\n    if (s[i] >= 'a' && s[i] <= 'z') cnt++;\n}\ncout << cnt << \" \" << (char)('a' + 2);",
        py: "s = 'Abc9'\ncnt = 0\nfor ch in s:\n    if 'a' <= ch <= 'z':\n        cnt += 1\nprint(cnt, chr(ord('a') + 2))",
        expected: "2 c",
        explanation: "Only 'b' and 'c' are lowercase ('A' is uppercase, '9' is a digit). 'a' + 2 shifts 2 letters forward to 'c'."
      },
      drill: {
        title: "CS50x 'No-Vowels' or Caesar Shift Cold",
        cppTask: "Write a function cold that shifts only alphabetic chars by k positions (wrapping 'z'->'a' and 'Z'->'A') while leaving spaces/punctuation untouched.",
        pyTask: "Write caesar_shift(text, k) cold using ord() and chr() — wrap 'z'->'a' and 'Z'->'A', keep spaces/digits unchanged.",
        url: "https://cs50.harvard.edu/x/psets/2/",
        streakSaver: "Write a function cold that converts a string to Title Case without built-in title helpers."
      },
      checkQuestion: "Why do we do `(ch - 'a' + k) % 26 + 'a'` instead of `(ch + k) % 26`?"
    },
    {
      day: 6, week: 2, phase: 1,
      title: "Two-Index Array / String Manipulation",
      trace: {
        prompt: "What is `s` after the while loop finishes?",
        cpp: "string s = \"RACE\";\nint L = 0, R = 3;\nwhile (L < R) {\n    char tmp = s[L];\n    s[L] = s[R];\n    s[R] = tmp;\n    L++; R--;\n}\ncout << s;",
        py: "s = ['R', 'A', 'C', 'E']\nL, R = 0, 3\nwhile L < R:\n    s[L], s[R] = s[R], s[L]\n    L += 1; R -= 1\nprint(''.join(s))",
        expected: "ECAR",
        explanation: "Step 1 swaps R and E (L=1, R=2). Step 2 swaps A and C (L=2, R=1). Now L < R is false, loop stops!"
      },
      drill: {
        title: "Exercism 'Reverse String' + Clean Palindrome",
        cppTask: "Write isPalindrome(string s) cold that ignores spaces and uppercase/lowercase WITHOUT creating a second copy string (use L and R indices!).",
        pyTask: "Write is_palindrome(s: str) -> bool cold using L and R indices (no s[::-1] slicing!) ignoring spaces and letter case.",
        url: "https://exercism.org/",
        streakSaver: "Reverse an array of 5 ints in-place cold using L and R indices."
      },
      checkQuestion: "What would happen if your loop condition was `i < n` instead of `L < R` when swapping?"
    },
    {
      day: 7, week: 2, phase: 1,
      title: "Nested Loops & 2D Grids",
      trace: {
        prompt: "How many stars `*` are printed in total?",
        cpp: "int stars = 0;\nfor (int r = 0; r < 3; r++) {\n    for (int c = r; c < 3; c++) {\n        stars++;\n    }\n}\ncout << stars;",
        py: "stars = 0\nfor r in range(3):\n    for c in range(r, 3):\n        stars += 1\nprint(stars)",
        expected: "6",
        explanation: "r=0 -> c=0,1,2 (3). r=1 -> c=1,2 (2). r=2 -> c=2 (1). Total = 3 + 2 + 1 = 6."
      },
      drill: {
        title: "2D Matrix Row/Col Sums & Diagonal Check",
        cppTask: "Given a 3x3 int grid, write cold functions to return maxRowSum, maxColSum, and whether both diagonals have equal sums.",
        pyTask: "Given an NxN 2D list, write cold functions for max_row_sum, max_col_sum, and equal_diagonals(grid).",
        url: "https://pythontutor.com/",
        streakSaver: "Trace and code right-aligned Mario pyramid of height H cold."
      },
      checkQuestion: "In an N×N grid, what is the exact column index of the anti-diagonal at row `r`?"
    },
    {
      day: 8, week: 2, phase: 1,
      title: "Functions, Scope & Early Returns",
      trace: {
        prompt: "Does `x` in main change? What prints?",
        cpp: "int bump(int x) {\n    x = x + 10;\n    return x;\n}\nint main() {\n    int x = 5;\n    bump(x);\n    cout << x;\n}",
        py: "def bump(x):\n    x = x + 10\n    return x\n\nx = 5\nbump(x)\nprint(x)",
        expected: "5",
        explanation: "Pass-by-value (and immutable int rebinding in Python): `x` inside `bump` is a local copy, and the return value wasn't assigned back!"
      },
      drill: {
        title: "Exercism 'Pangram' or 'Isogram' Cold",
        cppTask: "Solve 'Isogram' or 'Pangram' on Exercism C++ cold using a boolean/int frequency array of size 26.",
        pyTask: "Solve 'Isogram' or 'Pangram' on Exercism Python cold using a Manual frequency array/dict (no len(set()) shortcut today!).",
        url: "https://exercism.org/",
        streakSaver: "Write a 26-bucket letter frequency counter for a word and print letters that appear > 1 time."
      },
      checkQuestion: "How do you map `'A'` and `'a'` to index `0` of a 26-element array?"
    },
    {
      day: 9, week: 2, phase: 1,
      title: "Systematic Debugging Without AI",
      trace: {
        prompt: "Find the sneaky bug for target = 9 in `[2, 5, 9]`.",
        cpp: "int findIdx(int a[], int n, int target) {\n    for (int i = 0; i < n - 1; i++) {\n        if (a[i] == target) return i;\n    }\n    return -1;\n}",
        py: "def find_idx(a, target):\n    for i in range(len(a) - 1):\n        if a[i] == target:\n            return i\n    return -1",
        expected: "Returns -1 instead of 2!",
        explanation: "`i < n - 1` stops one element too early, never checking the last element at index `n - 1`."
      },
      drill: {
        title: "Boundary Testing Drill (Empty, 1-Elem, First, Last)",
        cppTask: "Write removeDuplicatesSorted(vector<int>& nums) cold returning new length. Test 4 boundaries: {}, {5}, {1,1,1}, {1,2,3}.",
        pyTask: "Write remove_duplicates_sorted(nums: list) -> int in-place using a slow/fast index. Test [], [5], [1,1,1], [1,2,3].",
        url: "https://pythontutor.com/",
        streakSaver: "Step through your slow/fast pointer code on [1, 1, 2, 2, 3] in Python Tutor."
      },
      checkQuestion: "What 4 boundary inputs should you ALWAYS test before submitting any array function?"
    },
    {
      day: 10, week: 2, phase: 1,
      title: "PHASE 1 BOSS CHECKPOINT (3 Cold Passes)",
      trace: {
        prompt: "Boss Trace: What is printed?",
        cpp: "int a[5] = {3, 1, 4, 1, 5};\nint j = 0;\nfor (int i = 0; i < 5; i++) {\n    if (a[i] != 1) a[j++] = a[i];\n}\ncout << j << \":\" << a[0] << a[1] << a[2];",
        py: "a = [3, 1, 4, 1, 5]\nj = 0\nfor i in range(5):\n    if a[i] != 1:\n        a[j] = a[i]\n        j += 1\nprint(f'{j}:{a[0]}{a[1]}{a[2]}')",
        expected: "3:345",
        explanation: "Compacts all non-1 elements to the front using write-index `j`! Essential pattern for exams and clean array filtering."
      },
      drill: {
        title: "Complete All 3 Phase 1 Boss Checkpoint Tasks Cold",
        cppTask: "Open the Checkpoints tab and complete Phase 1 Tasks 1, 2, and 3 in a blank file with ZERO AI and ZERO autocomplete.",
        pyTask: "Open the Checkpoints tab and complete Phase 1 Tasks 1, 2, and 3 in a blank file with ZERO AI and ZERO autocomplete.",
        url: "https://pythontutor.com/",
        streakSaver: "Complete at least 1 of the 3 Phase 1 Boss tasks cold today, finish the other 2 tomorrow."
      },
      checkQuestion: "Did you pass 3 small problems in a row cold without freezing on a trace?"
    },

    // ==================== PHASE 2: WEEKS 3-4 (DAYS 11-20) ====================
    {
      day: 11, week: 3, phase: 2,
      title: "Addresses, Pointers & Object References",
      trace: {
        prompt: "Predict the final values of `a` and `b`.",
        cpp: "int a = 10, b = 20;\nint* p = &a;\n*p = 30;\np = &b;\n*p += a;\ncout << a << \" \" << b;",
        py: "a = [10]\nb = a\nb[0] = 30\nb = [20]\nb[0] += a[0]\nprint(a[0], b[0])",
        expected: "30 50",
        explanation: "First `*p = 30` mutates `a` to 30. Then `p` points to `b` (20), and `*p += a` adds 30 to 20 -> 50!"
      },
      drill: {
        title: "Pointer / Reference Swap & MinMax Out-Params",
        cppTask: "Write void swapPtr(int* x, int* y) and void getMinMax(const int arr[], int n, int* outMin, int* outMax) cold. Visualize in Python Tutor C++ mode!",
        pyTask: "Trace list aliasing vs shallow copy in Python Tutor, then write in-place list rotation rotate_right(nums, k) without slicing copies.",
        url: "https://pythontutor.com/cpp.html",
        streakSaver: "Step through today's trace snippet in Python Tutor and draw the boxes-and-arrows on paper."
      },
      checkQuestion: "In C++, what is the difference between `p = &b` and `*p = b`?"
    },
    {
      day: 12, week: 3, phase: 2,
      title: "Pass-by-Value vs. Reference (Const Safety)",
      trace: {
        prompt: "What prints here?",
        cpp: "void tweak(int x, int& y) {\n    x += 5;\n    y += 5;\n}\nint main() {\n    int a = 10, b = 10;\n    tweak(a, b);\n    cout << a << \" \" << b;\n}",
        py: "def tweak(num, items):\n    num += 5\n    items.append(5)\n\na = 10\nb = [10]\ntweak(a, b)\nprint(a, len(b))",
        expected: "C++: 10 15 | Python: 10 2",
        explanation: "`x` / `num` is passed by value/immutable binding, while `int& y` / mutable list `items` modifies the caller's data directly!"
      },
      drill: {
        title: "Bank Account / Wallet Balance Mutators Cold",
        cppTask: "Write bool withdraw(int& balanceCentavos, int amount) and int previewFee(const int& balanceCentavos) cold. Guard negative/overdraft!",
        pyTask: "Write a clean Account wallet dict/object processor where deposit/withdraw validate amounts and never corrupt state on error.",
        url: "https://pythontutor.com/cpp.html",
        streakSaver: "Write 3 tiny functions demonstrating value, reference (`&`), and `const &` in C++ (or copy vs in-place in Python)."
      },
      checkQuestion: "Why should money amounts in POS / PesoFlow apps be stored as integer centavos instead of `float`?"
    },
    {
      day: 13, week: 3, phase: 2,
      title: "Pointer Arithmetic & Array Decay / Slicing",
      trace: {
        prompt: "What does `*(arr + 2) - *arr` evaluate to?",
        cpp: "int arr[4] = {15, 25, 40, 60};\nint* p = arr + 1;\ncout << *p << \" \" << (*(arr + 2) - *arr);",
        py: "arr = [15, 25, 40, 60]\nsubelem = arr[1:]\nsub_first = subelem[0]\nprint(sub_first, arr[2] - arr[0])",
        expected: "25 25",
        explanation: "`arr + 1` points to index 1 (`25`). `*(arr + 2)` is `40`, minus `*arr` (`15`) = `25`."
      },
      drill: {
        title: "Pointer-Only String Length & Substring Search",
        cppTask: "Write int myStrLen(const char* s) and int findChar(const char* s, char target) cold using pointer arithmetic (no `[]` indexing!).",
        pyTask: "Write find_substring(haystack: str, needle: str) -> int cold WITHOUT `.find()` or `.index()` — pure index loops!",
        url: "https://pythontutor.com/cpp.html",
        streakSaver: "Write `myStrLen(const char* s)` cold and trace it on `\"UP\"` and `\"\"`."
      },
      checkQuestion: "What special character marks the end of a C-style string in memory?"
    },
    {
      day: 14, week: 3, phase: 2,
      title: "Structs / Classes & Data Modeling",
      trace: {
        prompt: "What prints?",
        cpp: "struct Item { string name; int price; };\nvoid discount(Item it) { it.price -= 20; }\nint main() {\n    Item coffee = {\"Latte\", 140};\n    discount(coffee);\n    cout << coffee.price;\n}",
        py: "class Item:\n    def __init__(self, name, price):\n        self.name = name; self.price = price\ndef replace_item(it):\n    it = Item('Water', 0)\ncoffee = Item('Latte', 140)\nreplace_item(coffee)\nprint(coffee.price)",
        expected: "140",
        explanation: "In C++, structs pass BY VALUE unless you use `Item& it`! In Python, rebinding local parameter `it = ...` doesn't change the caller's object."
      },
      drill: {
        title: "Model a Tambayan Cafe Menu & OrderLine Struct/Class",
        cppTask: "Define `struct OrderLine { string sku; int qty; int unitCentavos; };` and write `int calcOrderTotal(const vector<OrderLine>& lines)` cold.",
        pyTask: "Define `class OrderLine` with `__init__`, `subtotal()`, and `validate()`, then write `calc_order_total(lines)` cold.",
        url: "https://exercism.org/",
        streakSaver: "Fix the `discount` struct bug above using a reference/method and add a guard so price never drops below 0."
      },
      checkQuestion: "In C++, if a `vector<OrderLine>` has 5,000 items, why pass `const vector<OrderLine>&` instead of `vector<OrderLine>`?"
    },
    {
      day: 15, week: 3, phase: 2,
      title: "Dynamic Memory / Heap Lifetimes",
      trace: {
        prompt: "Spot the memory bug in this C++ / reference flow.",
        cpp: "int* p = new int(42);\nint* q = p;\ndelete p;\n// What is q right now?\ncout << \"q is dangling!\";",
        py: "cache = []\ndef record(row=[]):\n    row.append(1)\n    return len(row)\nprint(record(), record())",
        expected: "C++: q is dangling! | Python: 1 2",
        explanation: "C++: After `delete p`, `q` still holds the freed address (dangling pointer!). Python: default list `row=[]` is shared across calls!"
      },
      drill: {
        title: "Dynamic Array Resize (Build Your Own Mini-Vector)",
        cppTask: "Allocate `int* arr = new int[cap]`, write a `pushBack` helper that doubles capacity when full, copies elements, and `delete[]`s old memory cleanly!",
        pyTask: "Build a fixed-capacity `RingBuffer` class backed by `[None] * cap` with `push`, `pop`, and wrap-around index math.",
        url: "https://pythontutor.com/cpp.html",
        streakSaver: "Trace a 2->4 dynamic array resize on paper showing old array, copy loop, `delete[] old`, and pointer reassignment."
      },
      checkQuestion: "What happens if you do `arr = newArr;` BEFORE calling `delete[] arr;`?"
    },
    {
      day: 16, week: 4, phase: 2,
      title: "String Parsing & Tokenizing Messy Input",
      trace: {
        prompt: "What are `tok1` and `rest`?",
        cpp: "string line = \"POS-102,3,14500\";\nsize_t comma = line.find(',');\nstring tok1 = line.substr(0, comma);\nstring rest = line.substr(comma + 1);\ncout << tok1 << \"|\" << rest;",
        py: "line = 'POS-102,3,14500'\ncomma = line.find(',')\ntok1 = line[:comma]\nrest = line[comma+1:]\nprint(f'{tok1}|{rest}')",
        expected: "POS-102|3,14500",
        explanation: "`substr(0, comma)` grabs `comma` characters starting at 0; `comma + 1` skips past the comma itself."
      },
      drill: {
        title: "Cold CSV Line Parser (No Regex, With Error Handling)",
        cppTask: "Write `vector<string> splitCSV(const string& line, char delim)` cold that handles empty fields like `\"a,,c\"` -> 3 fields!",
        pyTask: "Write `split_csv(line: str, delim: str) -> list[str]` cold using a char loop (NO `.split()`) so you understand state machines; test `'a,,c'`!",
        url: "https://pythontutor.com/",
        streakSaver: "Hand-trace your splitter on `\"a,,c\"` and `\"\"`."
      },
      checkQuestion: "What should `splitCSV(\"a,b,\", ',')` return when there is a trailing comma?"
    },
    {
      day: 17, week: 4, phase: 2,
      title: "Function Decomposition (1 Job Per Function)",
      trace: {
        prompt: "Trace the pipeline output.",
        cpp: "int trimZero(int x) { return x < 0 ? 0 : x; }\nint applyTax(int c) { return c + (c * 12) / 100; }\ncout << applyTax(trimZero(1000 - 200));",
        py: "def trim_zero(x): return 0 if x < 0 else x\ndef apply_tax(c): return c + (c * 12) // 100\nprint(apply_tax(trim_zero(1000 - 200)))",
        expected: "896",
        explanation: "`1000 - 200 = 800` -> `trimZero(800) = 800` -> `800 + 96 = 896`. Small pure functions are effortless to trace and test!"
      },
      drill: {
        title: "Decompose a Pickleball DUPR / Match Standings Spec",
        cppTask: "Given match strings like `\"Uziah 11 - 7 Marco\"`, decompose into 3 cold helpers: `parseMatch`, `updatePlayerStats`, and `winRatePercent`.",
        pyTask: "Given match strings like `'Uziah 11 - 7 Marco'`, decompose into 3 cold helpers: `parse_match`, `update_player_stats`, and `rank_players`.",
        url: "https://exercism.org/",
        streakSaver: "Write just `parseMatch(\"Uziah 11 - 7 Marco\")` cold into a struct/tuple and test 2 edge inputs."
      },
      checkQuestion: "Rule of thumb: If a function needs 3 levels of indentation, what helper can you extract?"
    },
    {
      day: 18, week: 4, phase: 2,
      title: "OOP Encapsulation, Constructors & Invariants",
      trace: {
        prompt: "What prints?",
        cpp: "class Counter {\n    int v;\npublic:\n    Counter(int start = 0) : v(start < 0 ? 0 : start) {}\n    void hit() { v++; }\n    int get() const { return v; }\n};\nCounter c(-5); c.hit(); cout << c.get();",
        py: "class Counter:\n    def __init__(self, start=0):\n        self._v = 0 if start < 0 else start\n    def hit(self): self._v += 1\n    def get(self): return self._v\nc = Counter(-5); c.hit(); print(c.get())",
        expected: "1",
        explanation: "The constructor enforces the invariant (`v >= 0`), clamping `-5` to `0`, then `hit()` increments it to `1`."
      },
      drill: {
        title: "Build an InventoryStock Class Cold (CMSC 23 Style)",
        cppTask: "Write `class InventoryStock` cold with private `sku`, `onHand`, `reorderLevel`; methods `restock(n)`, `consume(n)` (returns bool), `needsReorder() const`.",
        pyTask: "Write `class InventoryStock` cold enforcing invariants (`on_hand >= 0`), `restock(n)`, `consume(n) -> bool`, and `needs_reorder() -> bool`.",
        url: "https://exercism.org/",
        streakSaver: "Write 4 `assert(...)` unit checks testing `InventoryStock` overdraft and negative restock attempts."
      },
      checkQuestion: "Why mark getters like `int get() const` with `const` in C++?"
    },
    {
      day: 19, week: 4, phase: 2,
      title: "Writing Your Own Mini Unit-Test Harness",
      trace: {
        prompt: "Which test case catches a hidden bug in `avg(a, b) = (a + b) / 2`?",
        cpp: "int avgBuggy(int a, int b) { return (a + b) / 2; }\nint avgSafe(int a, int b) { return a + (b - a) / 2; }\ncout << avgSafe(10, 20);",
        py: "def avg_floor(a, b):\n    return a + (b - a) // 2\nprint(avg_floor(10, 20), avg_floor(-5, -3))",
        expected: "C++: 15 | Python: 15 -4",
        explanation: "In C++/32-bit ints, `(a + b)` overflows when `a` and `b` are near `INT_MAX` (`2e9`), whereas `a + (b - a) / 2` never overflows!"
      },
      drill: {
        title: "Test-First Cash Change Breakdown (Bills & Coins)",
        cppTask: "FIRST write 5 `assert()` test cases, THEN write `vector<pair<int,int>> makeChange(int paid, int due)` cold for PH bills/coins (1000,500,200,100,50,20,10,5,1).",
        pyTask: "FIRST write 5 `assert` tests, THEN write `make_change(paid: int, due: int)` cold returning `{denom: count}` for PH bills/coins.",
        url: "https://exercism.org/",
        streakSaver: "Write the 5 `assert` test cases + greedy loop for `[100, 50, 20, 10, 5, 1]`."
      },
      checkQuestion: "What should `makeChange(paid, due)` return when `paid < due` or `paid == due`?"
    },
    {
      day: 20, week: 4, phase: 2,
      title: "PHASE 2 BOSS CHECKPOINT (Memory & Decomposition)",
      trace: {
        prompt: "Boss Trace: What prints?",
        cpp: "struct Box { int v; };\nvoid f(Box b, Box& r, Box* p) {\n    b.v = 1; r.v = 2; p->v = 3;\n}\nint main() {\n    Box x{9}, y{9}, z{9};\n    f(x, y, &z);\n    cout << x.v << y.v << z.v;\n}",
        py: "class Box:\n    def __init__(self, v): self.v = v\ndef f(a, b):\n    a = Box(1)\n    b.v = 2\nx, y = Box(9), Box(9)\nf(x, y)\nprint(f'{x.v}{y.v}')",
        expected: "C++: 923 | Python: 92",
        explanation: "`x` passed by value stays `9`; `y` passed by reference becomes `2`; `z` passed by pointer becomes `3`!"
      },
      drill: {
        title: "Complete All 3 Phase 2 Boss Checkpoint Tasks Cold",
        cppTask: "Open the Checkpoints tab and finish all 3 Phase 2 Boss Gate tasks from scratch without AI.",
        pyTask: "Open the Checkpoints tab and finish all 3 Phase 2 Boss Gate tasks from scratch without AI.",
        url: "https://pythontutor.com/cpp.html",
        streakSaver: "Complete Task 1 & Task 2 of the Phase 2 Boss Gate cold today."
      },
      checkQuestion: "Can you draw stack vs. heap frames on blank paper without hesitating?"
    },

    // ==================== PHASE 3: WEEKS 5-6 (DAYS 21-30) ====================
    {
      day: 21, week: 5, phase: 3,
      title: "Linked Lists I: Nodes, Head & Traversal",
      trace: {
        prompt: "Trace the pointer chain: what prints?",
        cpp: "struct Node { int val; Node* next; };\nNode c{30, nullptr};\nNode b{20, &c};\nNode a{10, &b};\ncout << a.next->next->val;",
        py: "class Node:\n    def __init__(self, val, nxt=None):\n        self.val = val; self.next = nxt\na = Node(10, Node(20, Node(30)))\nprint(a.next.next.val)",
        expected: "30",
        explanation: "`a.next` points to `b` (20); `b.next` points to `c` (30), whose `val` is `30`."
      },
      drill: {
        title: "Singly Linked List: pushFront, pushBack, print, count",
        cppTask: "Draw boxes-and-arrows FIRST, then code `pushFront(Node*& head, int v)` and `pushBack(Node*& head, int v)` cold. Test empty list `head == nullptr`!",
        pyTask: "Draw boxes-and-arrows FIRST, then code `LinkedList` with `push_front`, `push_back`, and `to_list()` cold. Test on empty list!",
        url: "https://pythontutor.com/cpp.html",
        streakSaver: "Draw and code `pushFront` + `countNodes(head)` cold."
      },
      checkQuestion: "Why does `pushBack` crash with a segfault if you start with `while (curr->next != nullptr)` when `head == nullptr`?"
    },
    {
      day: 22, week: 5, phase: 3,
      title: "Linked Lists II: Deletion & Reversal Cold",
      trace: {
        prompt: "If `curr` is at node 10 in `10 -> 20 -> 30`, what does `curr->next = curr->next->next` leave?",
        cpp: "// List: 10 -> 20 -> 30 -> null\n// Suppose target is 20 (allocated on stack/managed)\n// curr points to 10\n// curr->next = curr->next->next;\ncout << \"10 -> 30\";",
        py: "# List: 10 -> 20 -> 30 -> None\n# curr points to 10\n# curr.next = curr.next.next\nprint('10 -> 30')",
        expected: "10 -> 30",
        explanation: "Bypassing node 20 links 10 directly to 30 (in C++, remember to `Node* temp = curr->next; ... delete temp;` first so you don't leak 20!)."
      },
      drill: {
        title: "Delete by Value + Iterative 3-Pointer Reverse Cold",
        cppTask: "Draw `prev`, `curr`, `nextTemp` on paper first! Then code `Node* reverseList(Node* head)` and `deleteValue(Node*& head, int target)` cold.",
        pyTask: "Draw `prev`, `curr`, `nxt` on paper first! Then code `reverse_list(head)` and `delete_value(head, target)` cold.",
        url: "https://pythontutor.com/cpp.html",
        streakSaver: "Hand-draw the 4 steps of reversing `1 -> 2 -> 3 -> null` and code `reverseList` cold."
      },
      checkQuestion: "In `reverseList`, why MUST you save `Node* nextTemp = curr->next;` before doing `curr->next = prev;`?"
    },
    {
      day: 23, week: 5, phase: 3,
      title: "Stacks (LIFO) & Bracket / Undo Logic",
      trace: {
        prompt: "What stays on top of the stack at the end?",
        cpp: "vector<int> st;\nst.push_back(4);\nst.push_back(7);\nst.pop_back();\nst.push_back(9);\ncout << st.back() << \" \" << st.size();",
        py: "st = []\nst.append(4)\nst.append(7)\nst.pop()\nst.append(9)\nprint(st[-1], len(st))",
        expected: "9 2",
        explanation: "Push 4 -> [4]; Push 7 -> [4,7]; Pop -> [4]; Push 9 -> [4,9]. Top is 9, size is 2."
      },
      drill: {
        title: "Balanced Brackets Validator (`()`, `[]`, `{}`) Cold",
        cppTask: "Write `bool isBalanced(const string& s)` cold. Test `\"([{}])\"`, `\"([)]\"`, `\"(((\"` (leftover open!), and `\")))\"` (pop on empty!).",
        pyTask: "Write `is_balanced(s: str) -> bool` cold using a list stack. Test `'([{}])'`, `'([)]'`, `'((('`, and `')))'`!",
        url: "https://exercism.org/",
        streakSaver: "Code `isBalanced` cold and trace it on `\"([)]\"` and `\")]\"`."
      },
      checkQuestion: "What bug happens if you return `true` at the end of the loop instead of `return st.empty()`?"
    },
    {
      day: 24, week: 5, phase: 3,
      title: "Queues (FIFO) & Circular Buffers",
      trace: {
        prompt: "In a circular array of capacity 4, what is `(3 + 1) % 4`?",
        cpp: "int cap = 4, tail = 3;\ntail = (tail + 1) % cap;\ncout << tail;",
        py: "cap = 4\ntail = 3\ntail = (tail + 1) % cap\nprint(tail)",
        expected: "0",
        explanation: "Modulo `% cap` wraps index 4 cleanly back to index 0 without shifting elements in O(n)!"
      },
      drill: {
        title: "Cafe Barista Order Queue (Circular Array Implementation)",
        cppTask: "Implement a fixed-capacity `OrderQueue` class cold using an array, `head`, `tail`, `count`, `enqueue`, `dequeue`, `isEmpty`, `isFull`.",
        pyTask: "Implement a fixed-capacity `OrderQueue` class cold using `[None]*cap`, `head`, `tail`, `count`, `enqueue`, and `dequeue` (no `collections.deque`!).",
        url: "https://pythontutor.com/",
        streakSaver: "Trace 3 enqueues, 2 dequeues, and 2 wrap-around enqueues on a capacity-4 circular queue on paper."
      },
      checkQuestion: "Why is keeping an explicit `count` variable easier than telling full vs. empty from `head == tail` alone?"
    },
    {
      day: 25, week: 5, phase: 3,
      title: "Hash Maps / Frequency & O(1) Lookups",
      trace: {
        prompt: "What does this print?",
        cpp: "unordered_map<char, int> freq;\nfor (char c : string(\"banana\")) freq[c]++;\ncout << freq['a'] << \" \" << freq['z'];",
        py: "freq = {}\nfor c in 'banana':\n    freq[c] = freq.get(c, 0) + 1\nprint(freq.get('a', 0), freq.get('z', 0))",
        expected: "3 0",
        explanation: "'a' appears 3 times. Watch out in C++: reading `freq['z']` with `[]` actually inserts `'z' -> 0` into the map! Use `.count()` or `.find()` if you don't want to insert."
      },
      drill: {
        title: "Two-Sum Indices & First Non-Repeating SKU Cold",
        cppTask: "Write `pair<int,int> twoSum(const vector<int>& nums, int target)` in ONE O(n) pass using `unordered_map<int,int>`, plus `firstUniqueSku`.",
        pyTask: "Write `two_sum(nums, target)` in ONE O(n) pass using a dict `{value: index}`, plus `first_unique_sku(skus)`.",
        url: "https://pythontutor.com/",
        streakSaver: "Code O(n) `twoSum` cold and trace `[3, 2, 4]` with `target = 6` (make sure you don't use index 0 twice: `3 + 3`!)."
      },
      checkQuestion: "Why must you check `seen.find(need)` BEFORE inserting `seen[nums[i]] = i` on `[3, 2, 4]`, `target = 6`?"
    },
    {
      day: 26, week: 6, phase: 3,
      title: "Recursion & Call Stack Dry-Runs",
      trace: {
        prompt: "What is the exact output order?",
        cpp: "void walk(int n) {\n    if (n == 0) return;\n    cout << n;\n    walk(n - 1);\n    cout << n;\n}\n// walk(3)",
        py: "def walk(n):\n    if n == 0: return\n    print(n, end='')\n    walk(n - 1)\n    print(n, end='')\nwalk(3)",
        expected: "321123",
        explanation: "Work BEFORE recursive call happens on the way DOWN (3,2,1); work AFTER recursive call happens as stack frames pop BACK UP (1,2,3)!"
      },
      drill: {
        title: "CS50x 'Recursive atoi' + Digit Sum Cold",
        cppTask: "Write `int recAtoi(string s)` cold using recursion (convert last char `s.back() - '0'`, pop/slice, return `10 * recAtoi(prefix) + lastDigit`).",
        pyTask: "Write `rec_atoi(s: str) -> int` cold using recursion (no `int(s)`!), plus recursive `sum_digits(n)`.",
        url: "https://cs50.harvard.edu/x/psets/3/",
        streakSaver: "Trace `recAtoi(\"482\")` stack frames down to base case and back up on paper."
      },
      checkQuestion: "What happens to any recursive function if your recursive step doesn't shrink the input toward the base case?"
    },
    {
      day: 27, week: 6, phase: 3,
      title: "Binary Search (Iterative & Recursive)",
      trace: {
        prompt: "Trace `L`, `R`, `mid` on `[10, 20, 30, 40, 50]` for target `40`.",
        cpp: "// Step 1: L=0, R=4 -> mid=2 (30 < 40) -> L = mid + 1 = 3\n// Step 2: L=3, R=4 -> mid=3 (40 == 40) -> return 3!\ncout << 3;",
        py: "# Step 1: L=0, R=4 -> mid=2 (30 < 40) -> L = mid + 1 = 3\n# Step 2: L=3, R=4 -> mid=3 (40 == 40) -> return 3\nprint(3)",
        expected: "3",
        explanation: "Always do `L = mid + 1` or `R = mid - 1` when `while (L <= R)`. Setting `L = mid` can cause an infinite loop!"
      },
      drill: {
        title: "Binary Search + First Occurrence (Lower Bound) Cold",
        cppTask: "Write `int binarySearch(const vector<int>& a, int target)` AND `int firstOccurrence(const vector<int>& a, int target)` on duplicates `[1,2,2,2,5]` cold.",
        pyTask: "Write `binary_search(a, target)` AND `first_occurrence(a, target)` on `[1,2,2,2,5]` cold (no `bisect`!).",
        url: "https://exercism.org/",
        streakSaver: "Code standard `binarySearch` cold and test empty `[]`, `[5]` hit, `[5]` miss, first, and last."
      },
      checkQuestion: "Why does `while (L < R)` fail on a 1-element array `[5]` if you don't handle `L == R`?"
    },
    {
      day: 28, week: 6, phase: 3,
      title: "Sorting Mechanics: Insertion & Merge Step",
      trace: {
        prompt: "After 1 merge step of `[2, 6]` and `[1, 4]`, what is the merged order?",
        cpp: "// Compare 2 vs 1 -> pick 1\n// Compare 2 vs 4 -> pick 2\n// Compare 6 vs 4 -> pick 4\n// Append remaining -> 6\ncout << \"1 2 4 6\";",
        py: "# Compare 2 vs 1 -> 1\n# Compare 2 vs 4 -> 2\n# Compare 6 vs 4 -> 4\n# Remaining -> 6\nprint('1 2 4 6')",
        expected: "1 2 4 6",
        explanation: "Two-pointer merge compares heads of two sorted halves in O(n) and appends whichever leftover tail remains!"
      },
      drill: {
        title: "Implement Insertion Sort + Merge Sort Cold",
        cppTask: "Code `insertionSort` and `mergeTwoSorted` + `mergeSort` cold. Print each merge step to watch divide-and-conquer live!",
        pyTask: "Code `insertion_sort` and `merge_two_sorted` + `merge_sort` cold without `.sort()`. Print each merge step!",
        url: "https://pythontutor.com/",
        streakSaver: "Write `mergeTwoSorted(a, b)` cold and test when `a` finishes early vs `b` finishes early."
      },
      checkQuestion: "Why do you need TWO cleanup `while` loops after `while (i < a.size() && j < b.size())` in merge?"
    },
    {
      day: 29, week: 6, phase: 3,
      title: "Binary Trees & Pre/In/Post-Order Traversals",
      trace: {
        prompt: "For root `2` with left `1` and right `3`, what is IN-ORDER traversal?",
        cpp: "// In-order: Left -> Node -> Right\ncout << \"1 2 3\";",
        py: "# In-order: Left -> Node -> Right\nprint('1 2 3')",
        expected: "1 2 3",
        explanation: "On a Binary Search Tree (BST), In-Order traversal (`Left, Root, Right`) ALWAYS visits values in sorted ascending order!"
      },
      drill: {
        title: "BST Insert, Search, Height & Traversals Cold",
        cppTask: "Build `struct TreeNode`, write `insertBST`, `treeHeight`, and `inOrder` cold. Hand-trace inserting `4, 2, 6, 1, 3` first!",
        pyTask: "Build `class TreeNode`, write `insert_bst`, `tree_height`, and `in_order` cold. Hand-trace inserting `4, 2, 6, 1, 3` first!",
        url: "https://pythontutor.com/",
        streakSaver: "Hand-draw the BST after inserting `4, 2, 6, 1, 3` and write out Pre-order, In-order, and Post-order."
      },
      checkQuestion: "What is the base-case height of an empty `nullptr` / `None` subtree?"
    },
    {
      day: 30, week: 6, phase: 3,
      title: "PHASE 3 BOSS CHECKPOINT (Core DSA Dry-Runs)",
      trace: {
        prompt: "Boss Trace: Fast & Slow pointers on `1 -> 2 -> 3 -> 4 -> 5`. Where is `slow` when `fast` stops?",
        cpp: "// Start: slow=1, fast=1\n// Step 1: slow=2, fast=3\n// Step 2: slow=3, fast=5 (fast->next is null, stop!)\ncout << 3;",
        py: "# Start: slow=1, fast=1\n# Step 1: slow=2, fast=3\n# Step 2: slow=3, fast=5 (fast.next is None, stop!)\nprint(3)",
        expected: "3",
        explanation: "Moving `fast` 2 steps and `slow` 1 step finds the exact middle node (`3`) in one pass!"
      },
      drill: {
        title: "Complete All 3 Phase 3 Boss Checkpoint Tasks Cold",
        cppTask: "Open the Checkpoints tab and pass all 3 Phase 3 DSA Boss tasks cold (paper diagram first, code second).",
        pyTask: "Open the Checkpoints tab and pass all 3 Phase 3 DSA Boss tasks cold (paper diagram first, code second).",
        url: "https://pythontutor.com/",
        streakSaver: "Complete the Linked List & Stack/HashMap Boss tasks cold today."
      },
      checkQuestion: "Did you draw every pointer arrow on paper before touching the keyboard?"
    },

    // ==================== PHASE 4: WEEKS 7-8 (DAYS 31-40) ====================
    {
      day: 31, week: 7, phase: 4,
      title: "Project Brick 1: Input Validation & Sanitization",
      trace: {
        prompt: "What edge case slips past `if (qty > 0)` in JS/Python/C++ user input?",
        cpp: "// Input string: \"  \" or \"00\" or \"999999999\" (overflow!)\nint qty = 100000;\nbool ok = (qty >= 1 && qty <= 999);\ncout << ok;",
        py: "# Always bound BOTH min and max!\nqty = 100000\nok = 1 <= qty <= 999\nprint(ok)",
        expected: "0 / False",
        explanation: "Real POS/finance apps must enforce upper bounds (`<= 999`), integer type checks, trimmed strings, and non-empty SKU rules!"
      },
      drill: {
        title: "Write a Pure Form/Order Validator Module Cold",
        cppTask: "Write a pure `validateOrderInput` module cold returning structured errors (empty name, invalid qty, negative price, invalid promo code).",
        pyTask: "Write a pure `validate_order_input` module cold returning a list of structured field errors (test 6 bad inputs!).",
        url: "https://developer.mozilla.org/",
        streakSaver: "Pick 1 form in Cafe POS or PesoFlow and write 5 validation edge-case tests cold."
      },
      checkQuestion: "Why return structured error messages instead of silently clamping bad user input?"
    },
    {
      day: 32, week: 7, phase: 4,
      title: "Project Brick 2: Exact POS Cart & VAT/Discount Math",
      trace: {
        prompt: "Why does `0.1 + 0.2 == 0.3` evaluate to FALSE in binary floating-point?",
        cpp: "bool eq = (0.1 + 0.2 == 0.3);\nint centavos = 10 + 20;\ncout << eq << \" \" << (centavos == 30);",
        py: "eq = (0.1 + 0.2 == 0.3)\ncentavos = 10 + 20\nprint(eq, centavos == 30)",
        expected: "0 1 / False True",
        explanation: "`0.1 + 0.2` is `0.30000000000000004` in IEEE-754 float! Integer centavos (`10 + 20 == 30`) are 100% exact."
      },
      drill: {
        title: "Tambayan Cafe POS Receipt Engine Cold",
        cppTask: "Code a complete centavo-based Receipt Engine cold: item subtotals, Senior/PWD discount rule, VAT breakdown, and formatted PHP currency string.",
        pyTask: "Code a complete centavo-based Receipt Engine cold: item subtotals, Senior/PWD discount rule, VAT breakdown, and formatted `₱145.50` string.",
        url: "https://fanning-fan.github.io/tambayan-cafe-pos/",
        streakSaver: "Write `formatPeso(int centavos) -> string` cold handling `0`, `5` (`₱0.05`), `14550` (`₱145.50`), and `-250`."
      },
      checkQuestion: "Does `formatPeso(5)` output `₱0.05` or accidentally `₱0.5`?"
    },
    {
      day: 33, week: 7, phase: 4,
      title: "Project Brick 3: State Machines (Order Lifecycle)",
      trace: {
        prompt: "Should a `CANCELLED` order ever transition to `PAID`?",
        cpp: "// Valid: DRAFT -> PENDING -> PAID -> COMPLETED\n// Invalid: CANCELLED -> PAID (reject!)\ncout << \"REJECT\";",
        py: "ALLOWED = {'DRAFT': {'PENDING', 'CANCELLED'}, 'PENDING': {'PAID', 'CANCELLED'}}\nprint('PAID' in ALLOWED.get('CANCELLED', set()))",
        expected: "REJECT / False",
        explanation: "Explicit transition maps prevent impossible UI/database bugs when users double-click buttons or lose Wi-Fi."
      },
      drill: {
        title: "Build an Order / Sync State Machine Cold",
        cppTask: "Model an `enum OrderState` and write `bool transitionOrder(Order& o, OrderState next)` cold that logs timestamps and blocks illegal jumps.",
        pyTask: "Build an `OrderStateMachine` cold with `ALLOWED_TRANSITIONS`, timestamps, and 6 unit assertions.",
        url: "https://developer.mozilla.org/",
        streakSaver: "Draw the state diagram for `Tambayan Cafe POS` offline sync (`QUEUED -> SYNCING -> SYNCED / FAILED`) and code the transition check."
      },
      checkQuestion: "What transitions should be allowed out of `FAILED` when internet reconnects?"
    },
    {
      day: 34, week: 7, phase: 4,
      title: "Light Easy LeetCode #1 (Arrays / Sliding Window)",
      trace: {
        prompt: "Sliding window of size 3 on `[2, 1, 5, 1, 3]`: how do you go from `[2,1,5]=8` to `[1,5,1]` in O(1)?",
        cpp: "int win = 8;\n// Add entering element (1), subtract leaving element (2)\nwin = win + 1 - 2;\ncout << win;",
        py: "win = 8\nwin = win + 1 - 2\nprint(win)",
        expected: "7",
        explanation: "`win + arr[i] - arr[i - k]` updates a 30-day revenue rolling average in O(1) per day instead of re-summing!"
      },
      drill: {
        title: "7-Day Rolling Revenue / Steps Average + Best Time to Buy/Sell",
        cppTask: "Write `vector<int> rolling7DaySum(const vector<int>& daily)` cold (great for PesoFlow / Galaxy Watch step stats!) + LeetCode 121 (Best Time to Buy & Sell Stock).",
        pyTask: "Write `rolling_k_sum(daily, k)` cold in O(n) + solve Best Time to Buy & Sell Stock cold in 20 mins.",
        url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
        streakSaver: "Solve Best Time to Buy & Sell Stock cold in one O(n) pass tracking `minPriceSoFar`."
      },
      checkQuestion: "What is the time and extra space complexity of your rolling sum function?"
    },
    {
      day: 35, week: 7, phase: 4,
      title: "Project Brick 4: Idempotency & Offline Sync Deduplication",
      trace: {
        prompt: "If the cashier taps 'Submit' twice offline with `txId = 'tx-99'`, how many orders should be saved?",
        cpp: "unordered_map<string, int> ledger;\nstring id = \"tx-99\";\nif (!ledger.count(id)) ledger[id] = 150;\nif (!ledger.count(id)) ledger[id] = 150;\ncout << ledger.size();",
        py: "ledger = {}\nfor tx_id in ['tx-99', 'tx-99']:\n    if tx_id not in ledger:\n        ledger[tx_id] = 150\nprint(len(ledger))",
        expected: "1",
        explanation: "Keying queued transactions by a unique client `txId` makes retries idempotent — zero duplicate charges!"
      },
      drill: {
        title: "Merge Offline POS Queue Without Duplicates Cold",
        cppTask: "Given `serverOrders` and `offlineQueue` (with `txId` and `updatedAt`), write `mergeSyncQueue` cold that deduplicates and keeps the newer timestamp.",
        pyTask: "Write `merge_sync_queue(server_orders, offline_queue)` cold that deduplicates by `tx_id`, preserves chronological order, and resolves conflicts.",
        url: "https://fanning-fan.github.io/tambayan-cafe-pos/",
        streakSaver: "Write a 15-line deduplicating batch merger keyed by `txId` and test 3 duplicate scenarios."
      },
      checkQuestion: "Why generate `txId` on the client BEFORE sending the network request instead of waiting for the server?"
    },
    {
      day: 36, week: 8, phase: 4,
      title: "Project Brick 5: Reading & Refactoring Existing Code Cold",
      trace: {
        prompt: "Read-first discipline: before editing any file in your repo, name 3 things you trace.",
        cpp: "// 1. Inputs & types\n// 2. State mutated / side effects\n// 3. Failure / empty cases\ncout << \"TRACE FIRST\";",
        py: "# 1. Inputs & types\n# 2. State mutated / side effects\n# 3. Failure / empty cases\nprint('TRACE FIRST')",
        expected: "TRACE FIRST",
        explanation: "Freelance clients pay you to safely change existing code without breaking working features."
      },
      drill: {
        title: "Audit & Refactor 1 Function in Cafe POS or HAIZU Cold",
        cppTask: "Open one JS/C++ file in `cafe-pos` or `cmsc23-labs`, trace one messy 40-line function on paper, extract 2 pure helpers, and test it cold.",
        pyTask: "Open one file in `cafe-pos`, `pesoflow`, or `pickle-stack-pwa`, trace a 40-line function on paper, extract 2 pure helpers, and test cold.",
        url: "https://developer.mozilla.org/",
        streakSaver: "Trace 1 existing function in `cafe-pos` or `pesoflow` line-by-line and document 1 edge-case bug you found."
      },
      checkQuestion: "What hidden edge case did you discover just by reading your old AI-written code line-by-line?"
    },
    {
      day: 37, week: 8, phase: 4,
      title: "Light Easy LeetCode #2 (Hash Map / Anagram / Grouping)",
      trace: {
        prompt: "Why do `'tea'` and `'eat'` produce the same sorted signature?",
        cpp: "string a = \"tea\", b = \"eat\";\nsort(a.begin(), a.end());\nsort(b.begin(), b.end());\ncout << (a == b) << \" \" << a;",
        py: "a, b = 'tea', 'eat'\nprint(''.join(sorted(a)) == ''.join(sorted(b)), ''.join(sorted(a)))",
        expected: "1 aet / True aet",
        explanation: "Canonical keys (`\"aet\"` or 26-char count signatures) let hash maps group equivalent items in O(n)!"
      },
      drill: {
        title: "Valid Anagram + Category Sales Aggregator Cold",
        cppTask: "Solve LeetCode 242 (Valid Anagram) cold in O(n) using a 26-int array, then write a POS daily sales grouper by `(date, category)`.",
        pyTask: "Solve Valid Anagram cold in O(n) without `Counter`, then write a POS daily sales aggregator grouped by `(date, category)`.",
        url: "https://leetcode.com/problems/valid-anagram/",
        streakSaver: "Solve Valid Anagram cold in under 10 minutes including length-mismatch early exit."
      },
      checkQuestion: "Why check `if (s.size() != t.size()) return false;` on line 1 of Valid Anagram?"
    },
    {
      day: 38, week: 8, phase: 4,
      title: "Project Brick 6: PikPikol / Pickleball Matchmaking Logic Cold",
      trace: {
        prompt: "With 4 players sorted by DUPR `[2.40, 2.50, 2.90, 3.00]`, which pairing balances team averages best?",
        cpp: "// Team A: (1st + 4th) = 2.40 + 3.00 = 5.40 (avg 2.70)\n// Team B: (2nd + 3rd) = 2.50 + 2.90 = 5.40 (avg 2.70)!\ncout << \"1+4 vs 2+3\";",
        py: "p = [2.40, 2.50, 2.90, 3.00]\nprint(round((p[0]+p[3]) - (p[1]+p[2]), 2))",
        expected: "1+4 vs 2+3 / 0.0",
        explanation: "Pairing `(lowest + highest)` against `(2nd + 3rd)` minimizes skill gap — real algorithm logic for PikPikol!"
      },
      drill: {
        title: "Build Balanced Doubles Court Assigner Cold",
        cppTask: "Given `vector<Player>` (name, dupr, gamesPlayed), sort by fewest gamesPlayed first (fairness), take 4, sort by DUPR, and output balanced doubles teams cold!",
        pyTask: "Given a list of players `(name, dupr, games_played)`, pick the 4 with fewest games, balance `(1st+4th)` vs `(2nd+3rd)`, and increment `games_played` cold!",
        url: "https://pythontutor.com/",
        streakSaver: "Code the 4-player `(0,3) vs (1,2)` team balancer + diff calculator cold."
      },
      checkQuestion: "What happens if only 3 players are waiting in the queue when `assignCourt` is called?"
    },
    {
      day: 39, week: 8, phase: 4,
      title: "Mock Paper Exam Simulation (Timed 45-Min Cold)",
      trace: {
        prompt: "Exam Strategy Trace: How do you spend the first 5 minutes of a coding exam?",
        cpp: "// Min 1-2: Read constraints & boundary inputs (0, 1, negatives, null)\n// Min 3-5: Hand-trace 1 small example on paper BEFORE writing code\ncout << \"PAPER FIRST\";",
        py: "# Min 1-2: Read constraints & boundary inputs\n# Min 3-5: Hand-trace 1 example on paper BEFORE coding\nprint('PAPER FIRST')",
        expected: "PAPER FIRST",
        explanation: "5 minutes on paper saves 30 minutes of panicked trial-and-error debugging during UP Cebu lab/written exams."
      },
      drill: {
        title: "45-Minute Closed-Notes Mock Exam (2 Problems)",
        cppTask: "Timer ON (45m), docs/AI CLOSED: (1) Reverse every k-group or remove nth node from end of a Linked List; (2) Group & rank student scores from CSV strings.",
        pyTask: "Timer ON (45m), docs/AI CLOSED: (1) Remove all nodes > X from a Linked List & return new head; (2) Group & rank student scores from CSV strings.",
        url: "https://pythontutor.com/",
        streakSaver: "Do Problem 1 under a strict 20-minute closed-notes timer."
      },
      checkQuestion: "Where did you hesitate during the closed-notes timer — syntax, pointer edge case, or problem decomposition?"
    },
    {
      day: 40, week: 8, phase: 4,
      title: "PHASE 4 GRADUATION: Ship Real Feature Cold",
      trace: {
        prompt: "Final Check: You hit a bug in a freelance client's app. What is your 3-step protocol?",
        cpp: "// 1. Reproduce with smallest failing input\n// 2. Trace expected vs actual state line-by-line\n// 3. Fix + add regression test\ncout << \"FOUNDATION SOLID\";",
        py: "# 1. Reproduce with smallest failing input\n# 2. Trace expected vs actual state\n# 3. Fix + add regression test\nprint('FOUNDATION SOLID')",
        expected: "FOUNDATION SOLID",
        explanation: "You no longer guess or beg AI to rewrite files. You isolate, trace, verify, and ship."
      },
      drill: {
        title: "Ship Your Phase 4 Graduation Brick into Production",
        cppTask: "Ship your cold-coded module + unit tests into `cafe-pos`, `pesoflow`, or `pickle-stack-pwa`, and mark all 4 Boss Gates complete!",
        pyTask: "Ship your cold-coded module + unit tests into `cafe-pos`, `pesoflow`, or `pickle-stack-pwa`, and mark all 4 Boss Gates complete!",
        url: "https://fanning-fan.github.io/tambayan-cafe-pos/",
        streakSaver: "Run your self-written unit tests and log your 8-week reflection!"
      },
      checkQuestion: "Compare Day 1 vs Day 40: how fast can you trace an unfamiliar function cold now?"
    }
  ]
};


// Curated Multi-Platform Links for All 40 Days:
// Connects every day directly to Exercism, freeCodeCamp / CS50x, MDN Web Docs, and cppreference.
window.PLATFORM_LINKS_BY_DAY = {
  1:  { exSlug: "lasagna", exName: "Exercism: Lasagna / Numbers", altName: "CS50x: Half + fCC Numbers", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators", cppDoc: "https://en.cppreference.com/w/cpp/language/operator_arithmetic" },
  2:  { exSlug: "leap", exName: "Exercism: Leap", altName: "freeCodeCamp: Booleans & Conditionals", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else", cppDoc: "https://en.cppreference.com/w/cpp/language/if" },
  3:  { exSlug: "raindrops", exName: "Exercism: Raindrops", altName: "CS50x: Prime + fCC Loops Lab", altUrl: "https://cs50.harvard.edu/x/psets/1/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration", cppDoc: "https://en.cppreference.com/w/cpp/language/for" },
  4:  { exSlug: "high-scores", exName: "Exercism: Arrays / High Scores", altName: "freeCodeCamp: Pyramid & Array Loops", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array", cppDoc: "https://en.cppreference.com/w/cpp/container/vector" },
  5:  { exSlug: "rotational-cipher", exName: "Exercism: Rotational Cipher", altName: "CS50x: Caesar / No-Vowels", altUrl: "https://cs50.harvard.edu/x/psets/2/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charCodeAt", cppDoc: "https://en.cppreference.com/w/cpp/string/basic_string" },
  6:  { exSlug: "reverse-string", exName: "Exercism: Reverse String", altName: "freeCodeCamp: Palindrome Checker Project", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/#build-a-palindrome-checker-project", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String", cppDoc: "https://en.cppreference.com/w/cpp/algorithm/swap" },
  7:  { exSlug: "matrix", exName: "Exercism: Matrix (2D Grids)", altName: "CS50x: Mario More (Nested Loops)", altUrl: "https://cs50.harvard.edu/x/psets/1/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections", cppDoc: "https://en.cppreference.com/w/cpp/container/array" },
  8:  { exSlug: "pangram", exName: "Exercism: Pangram / Isogram", altName: "freeCodeCamp: Gradebook App Functions", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions", cppDoc: "https://en.cppreference.com/w/cpp/language/functions" },
  9:  { exSlug: "eliuds-eggs", exName: "Exercism: Eliud's Eggs (Bit/Loop Debug)", altName: "freeCodeCamp: Debugging Workshop", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Solve_JavaScript_problems", cppDoc: "https://en.cppreference.com/w/cpp/error/assert" },
  10: { exSlug: "two-fer", exName: "Exercism Dashboard (Pick 3 Unseen Easy)", altName: "freeCodeCamp: Palindrome / Gradebook Cold", altUrl: "https://exercism.org/dashboard", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference", cppDoc: "https://en.cppreference.com/w/" },

  11: { exSlug: "making-the-grade", exName: "Exercism: References & Pointers Track", altName: "CS50x Week 4: Memory & Pointers", altUrl: "https://cs50.harvard.edu/x/weeks/4/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures", cppDoc: "https://en.cppreference.com/w/cpp/language/pointer" },
  12: { exSlug: "election-day", exName: "Exercism: Election Day (References & Structs)", altName: "freeCodeCamp: Mutability & Object Refs", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects", cppDoc: "https://en.cppreference.com/w/cpp/language/reference" },
  13: { exSlug: "acronym", exName: "Exercism: Acronym (Char/Pointer Scan)", altName: "CS50x Week 4: char* & Pointer Arithmetic", altUrl: "https://cs50.harvard.edu/x/weeks/4/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice", cppDoc: "https://en.cppreference.com/w/cpp/string/byte" },
  14: { exSlug: "ellens-alien-game", exName: "Exercism: Classes & Structs Concept", altName: "freeCodeCamp: OOP & Classes Module", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes", cppDoc: "https://en.cppreference.com/w/cpp/language/classes" },
  15: { exSlug: "power-of-troy", exName: "Exercism C++: Power of Troy (Smart/Heap Ptrs)", altName: "CS50x: Valgrind & Heap Memory", altUrl: "https://cs50.harvard.edu/x/weeks/4/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Memory_management", cppDoc: "https://en.cppreference.com/w/cpp/language/new" },
  16: { exSlug: "log-levels", exName: "Exercism: Log Levels (String Parsing)", altName: "freeCodeCamp: Calorie Counter Input Parser", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf", cppDoc: "https://en.cppreference.com/w/cpp/string/basic_string/substr" },
  17: { exSlug: "freelancer-rates", exName: "Exercism: Freelancer Rates (Helper Functions)", altName: "freeCodeCamp: Functional Decomposition", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions", cppDoc: "https://en.cppreference.com/w/cpp/language/functions" },
  18: { exSlug: "bank-account", exName: "Exercism: Bank Account (OOP Invariants)", altName: "freeCodeCamp: Shopping Cart OOP Project", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements", cppDoc: "https://en.cppreference.com/w/cpp/language/constructor" },
  19: { exSlug: "change", exName: "Exercism: Change / Cash Breakdown", altName: "freeCodeCamp: Cash Register Project!", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/#build-a-cash-register-project", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger", cppDoc: "https://en.cppreference.com/w/cpp/error/assert" },
  20: { exSlug: "robot-simulator", exName: "Exercism: Robot Simulator (OOP Boss)", altName: "Exercism Dashboard: Phase 2 Boss Check", altUrl: "https://exercism.org/dashboard", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes", cppDoc: "https://en.cppreference.com/w/cpp/language/classes" },

  21: { exSlug: "simple-linked-list", exName: "Exercism: Simple Linked List (Part 1)", altName: "freeCodeCamp: Work with Nodes in a Linked List", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/data-structures/work-with-nodes-in-a-linked-list", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures", cppDoc: "https://en.cppreference.com/w/cpp/language/pointer" },
  22: { exSlug: "linked-list", exName: "Exercism: Linked List (Delete & Reverse)", altName: "freeCodeCamp: Reverse a Linked List", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/data-structures/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Memory_management", cppDoc: "https://en.cppreference.com/w/cpp/language/delete" },
  23: { exSlug: "matching-brackets", exName: "Exercism: Matching Brackets (Stack)", altName: "freeCodeCamp: Create a Stack Class", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/data-structures/create-a-stack-class", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop", cppDoc: "https://en.cppreference.com/w/cpp/container/stack" },
  24: { exSlug: "circular-buffer", exName: "Exercism: Circular Buffer (Queue)", altName: "freeCodeCamp: Create a Circular Queue", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/data-structures/create-a-circular-queue", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder", cppDoc: "https://en.cppreference.com/w/cpp/container/queue" },
  25: { exSlug: "word-count", exName: "Exercism: Word Count (Hash Map)", altName: "freeCodeCamp: Create a Hash Table", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/data-structures/create-a-hash-table", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map", cppDoc: "https://en.cppreference.com/w/cpp/container/unordered_map" },
  26: { exSlug: "collatz-conjecture", exName: "Exercism: Collatz + CS50x Recursive atoi", altName: "freeCodeCamp: Decimal to Binary Recursion", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Glossary/Recursion", cppDoc: "https://en.cppreference.com/w/cpp/language/functions" },
  27: { exSlug: "binary-search", exName: "Exercism: Binary Search", altName: "freeCodeCamp: Implement Binary Search", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/algorithms/implement-binary-search", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor", cppDoc: "https://en.cppreference.com/w/cpp/algorithm/lower_bound" },
  28: { exSlug: "sieve", exName: "Exercism: Sorting & Sieve Mechanics", altName: "freeCodeCamp: Implement Insertion & Merge Sort", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/algorithms/implement-merge-sort", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort", cppDoc: "https://en.cppreference.com/w/cpp/algorithm/sort" },
  29: { exSlug: "binary-search-tree", exName: "Exercism: Binary Search Tree", altName: "freeCodeCamp: Add & Traverse a BST", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/data-structures/use-depth-first-search-in-a-binary-search-tree", mdn: "https://developer.mozilla.org/en-US/docs/Glossary/Tree", cppDoc: "https://en.cppreference.com/w/cpp/container/set" },
  30: { exSlug: "list-ops", exName: "Exercism: List Ops (Phase 3 DSA Boss)", altName: "freeCodeCamp: Coding Interview Prep DSA", altUrl: "https://www.freecodecamp.org/learn/coding-interview-prep/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures", cppDoc: "https://en.cppreference.com/w/cpp/container" },

  31: { exSlug: "isbn-verifier", exName: "Exercism: ISBN / Luhn Input Validator", altName: "freeCodeCamp: Form Validation & Telephone Check", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/#build-a-telephone-number-validator-project", mdn: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation", cppDoc: "https://en.cppreference.com/w/cpp/string/byte/isdigit" },
  32: { exSlug: "luhn", exName: "Exercism: Luhn + Cafe POS Centavo Receipt", altName: "freeCodeCamp: Cash Register Centavo Math", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/#build-a-cash-register-project", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat", cppDoc: "https://en.cppreference.com/w/cpp/types/integer" },
  33: { exSlug: "dnd-character", exName: "Exercism: State & Domain Modeling", altName: "MDN: Client-Side Storage & State Patterns", altUrl: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Client-side_storage", mdn: "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API", cppDoc: "https://en.cppreference.com/w/cpp/language/enum" },
  34: { exSlug: "series", exName: "Exercism: Series (Sliding Window)", altName: "LeetCode 121: Best Time to Buy & Sell Stock", altUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice", cppDoc: "https://en.cppreference.com/w/cpp/algorithm/max" },
  35: { exSlug: "allergies", exName: "Exercism: Deduplication & Set/Map Keys", altName: "MDN: Offline PWA Sync & Background Tasks", altUrl: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set", cppDoc: "https://en.cppreference.com/w/cpp/container/unordered_set" },
  36: { exSlug: "grade-school", exName: "Exercism: Grade School (Clean Refactor)", altName: "freeCodeCamp: LocalStorage Todo App Refactor", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage", cppDoc: "https://en.cppreference.com/w/cpp/container/map" },
  37: { exSlug: "anagram", exName: "Exercism: Anagram (+ LeetCode 242)", altName: "LeetCode 242: Valid Anagram", altUrl: "https://leetcode.com/problems/valid-anagram/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map", cppDoc: "https://en.cppreference.com/w/cpp/algorithm/sort" },
  38: { exSlug: "tournament", exName: "Exercism: Tournament Standings (PikPikol!)", altName: "freeCodeCamp: Leaderboard / Sorting Lab", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort", cppDoc: "https://en.cppreference.com/w/cpp/algorithm/sort" },
  39: { exSlug: "queen-attack", exName: "Exercism: Timed 45m Closed-Notes Exam", altName: "freeCodeCamp: Roman Numeral Converter Timed", altUrl: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/#build-a-roman-numeral-converter-project", mdn: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference", cppDoc: "https://en.cppreference.com/w/" },
  40: { exSlug: "yacht", exName: "Exercism: Yacht (Scoring Engine) + Ship POS!", altName: "MDN: Making PWAs Installable & Offline-Ready", altUrl: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps", mdn: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps", cppDoc: "https://en.cppreference.com/w/" }
};
