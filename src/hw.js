const isWerewolfWrap = () => {
  function isWerewolf(target) {
    let direct = "";
    let indirect = "";

    for (let ch of target) {
      if (true) {
        direct += ch;
        indirect = ch + indirect;
      }
    }
    return direct === indirect;
  }

  console.log(isWerewolf("level"));
};

const toAllTypesOfNumberWrap = () => {
  function toAllTypes(num) {
    return `binary: ${num.toString(2)},
            octal: ${num.toString(8)},
            decimal: ${num.toString(10)},
            hexadecimal: ${num.toString(16)}`;
  }

  console.log(toAllTypes(20));
};

const inventoryForOfWrap = () => {
  const inventory = ["sword", "shield", "potion"];

  for (const item of inventory) {
    console.log("You have a " + item);
  }
};

const basicForLoopWrap = () => {
  // 1. Start: let i = 0
  // 2. Condition: run as long as i < 5
  // 3. Step: increase i by 1 after each loop (i++)
  for (let i = 0; i < 5; i++) {
    console.log(i); // Prints 0, 1, 2, 3, 4
  }
};

const basicWhileLoopWrap = () => {
  let count = 0;

  while (count < 3) {
    console.log("Count is: " + count);
    count++; // CRITICAL: Always change the condition inside, or it runs forever!
  }
};

const getSuccessRateWrap = () => {
  function getSuccessRate(statistic) {
    let sum = statistic.length;
    let succeed = 0;
    for (let stat of statistic) {
      if (stat == 1) {
        succeed++;
      }
    }
    return sum !== 0 ? (100 * succeed) / sum : 0;
  }

  console.log(getSuccessRate("110111000001"));
};

const makeDecisionWrap = () => {
  function makeDecision(fuelRemaining, distance, fuelConsumption) {
    if (fuelRemaining < 0 || distance <= 0 || fuelConsumption <= 0) {
      return "please, enter the valid data";
    }

    let drivingRange = fuelRemaining / fuelConsumption;
    return drivingRange * 100 >= distance
      ? "reach gas station by themselves"
      : "ask for help";
  }

  console.log(makeDecision(-1, -5, 1000));
};

const numberRoundingWrap = () => {
  let num = 3.53796;
  console.log(+num.toFixed(2));
  console.log(num.toPrecision(4));

  console.log(Math.round(num * 100) / 100);
};

const countNetworkingWrap = () => {
  function countNetworking(quarantineLength, frequency) {
    const monthInYear = 11;
    let result = 0;
    for (let i = quarantineLength; i <= monthInYear; i++) {
      result++;
    }
    return Math.ceil(result / frequency);
  }
  console.log(countNetworking(3, 4));
};

const convertCurrencyWrap = () => {
  function convertCurrency(amount, exchangeRate, currencyName) {
    const x = Math.round(amount * exchangeRate * 100) / 100;
    return amount >= 0 && exchangeRate > 0
      ? `Give them ${x} ${currencyName}(s)`
      : "Enter valid data";
  }
  console.log(convertCurrency(100, 0, "euro"));
};

const getPlanWrap = () => {
  function getPlan(startProduction, numberOfMonths, percent) {
    const goals = [];
    for (let i = 0; i < numberOfMonths; i++) {
      startProduction = (startProduction * percent) / 100 + startProduction;
      goals.push(Math.floor(startProduction));
    }
    return goals;
  }
  console.log(getPlan(1000, 6, 20));
};

const getMinAndMaxWrap = () => {
  function getMinAndMax(numbers) {
    let min = numbers[0];
    for (let num of numbers) {
      if (num < min) {
        min = num;
      }
    }
    let max = numbers[0];
    for (let num of numbers) {
      if (num > max) {
        max = num;
      }
    }
    return `min = ${min}; max = ${max}`;
  }
  console.log(getMinAndMax([3, 54, 0b10, 10]));
};

const numberBasicsWrap = () => {
  console.log(+true);
  console.log(+4);
  let num = 53;
  console.log(num.toString(16)); //converting into hexadecimal count system.
  console.log(Number.MAX_VALUE); //1.7976931348623157e+308
  console.log(Number.MAX_SAFE_INTEGER); //9007199254740991
  console.log(typeof 342345234523452345234n); //bigint
  console.log(isFinite(Number.MAX_SAFE_INTEGER)); //true
  console.log(NaN === NaN); //false
  console.log(isNaN(NaN));
};

const getGuestsCountWrap = () => {
  function getGuestsCount(guestInput) {
    const correctNumber = parseInt(guestInput);
    if (isNaN(correctNumber)) {
      return "not a number";
    }

    return correctNumber;
  }

  console.log(getGuestsCount("12"));
  console.log(Number(Math.random().toFixed(2)));
};

const getRandomNumberWrap = () => {
  function getRandomNumber(min, max) {
    const result = [];
    for (let i = 0; i < 10; i++) {
      result.push(Math.floor(min + Math.random() * (max + 1 - min)));
    }
    return result;
  }
  console.log(getRandomNumber(5, 9));
};

const sumFromOneToNWrap = () => {
  const n = 7;
  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  console.log(sum);
};

const yearsAgoTableWrap = () => {
  const DAYS_IN_YEAR = 365;
  const MONTH_IN_YEAR = 12;

  for (let yearsAgo = 0; yearsAgo < 2026; yearsAgo++) {
    let daysAgo = yearsAgo * DAYS_IN_YEAR;
    let monthAgo = yearsAgo * MONTH_IN_YEAR;

    console.log(`${yearsAgo} ${monthAgo} ${daysAgo}`);
  }
};

const runningSumWrap = () => {
  let sum = 0;
  for (let i = 0; i < 15; i++) {
    sum = sum + i;
    console.log(sum);
  }
};

const calculateProfitWrap = () => {
  function calculateProfit(amount, percent, period) {
    let expectedReturn = amount;
    for (let i = 0; i < period; i++) {
      expectedReturn = expectedReturn + expectedReturn * (percent / 100);
    }
    return +(expectedReturn - amount).toFixed(2);
  }

  console.log(calculateProfit(1000, 5.5, 7));
};

const splitStringPairsWrap = () => {
  function splitString(str) {
    if (str.length === 0) {
      return [];
    }
    let evenStrings = [];

    for (let i = 0; i < str.length; i += 2) {
      evenStrings.push(str.slice(i, i + 2));
    }
    if (evenStrings[evenStrings.length - 1].length < 2) {
      evenStrings[evenStrings.length - 1] += "_";
    }
    return evenStrings;
  }
  console.log(splitString("auto "));
};

const splitStringPairsRefinedWrap = () => {
  function splitString(str) {
    if (str.length % 2 !== 0) {
      str += "_";
    }

    let evenStrings = [];
    for (let i = 1; i < str.length; i += 2) {
      evenStrings.push(str[i - 1] + str[i]);
    }
    return evenStrings;
  }
  console.log(splitString("work "));
};

const infiniteForCountdownWrap = () => {
  let i = 0;
  let j = 1;

  for (;;) {
    if (!(j > -2)) {
      break;
    }

    console.log(j, i);

    i++;
    j--;
  }
  console.log(i);
};

const continueOddNumbersWrap = () => {
  for (let i = 0; i < 10; i++) {
    if (i % 2 === 0) {
      continue;
    }
    console.log(i);
  }
};

const halvingIntegerCountWrap = () => {
  let n = 4096;
  let numbersList = [];

  for (; n > 0; n = n / 2) {
    if (n < 2) {
      break;
    }
    if (!Number.isInteger(n)) {
      break;
    }
    numbersList.push(n);
  }
  console.log(numbersList.length);
};

const halvingForLoopCountWrap = () => {
  let n = 2;
  let count = 0;
  for (; Number.isInteger(n); ) {
    n /= 2;
    count++;
  }

  console.log(count - 1);
};

const halvingDoWhileCountWrap = () => {
  let n = 2.1;
  let count = 0;
  // while (Number.isInteger(n)) {
  //   n /= 2;
  //   count++;
  // }
  do {
    n /= 2;
    count++;
  } while (Number.isInteger(n));
  console.log(count - 1);
};

const halvingWhileTrueCountWrap = () => {
  let n = 256;
  let count = 0;

  while (true) {
    n /= 2;

    if (!Number.isInteger(n)) {
      break;
    }

    count++;
  }

  console.log(count);
};

const randomUntilThresholdWrap = () => {
  let n = Math.random();

  while (n <= 0.9) {
    console.log(n);
    n = Math.random();
  }
};

const charCodesWrap = () => {
  const title = "Some thing - '\x53\x6f\x6d\x65\x20\x74\x68\x69\x6e\x67'";
  console.log(title.codePointAt(10));
  console.log(title[title.length - 1]); //g
  console.log(title.at(-1)); //g
  console.log(title.charAt(title.length - 1)); //g
  console.log(title);
};

const fromCodePointRangeWrap = () => {
  let str = "";
  for (let i = 1; i < 256; i++) {
    str += String.fromCodePoint(i);
  }

  console.log(str);
};

const localeCompareWrap = () => {
  const name1 = "їжак";
  const name2 = "яблуко";
  console.log(name1.localeCompare(name2) > 0);

  console.log("Ö" > "Z"); //true
  //but
  console.log("Ö".localeCompare("Z")); // -1
};

const numberToStringFormsWrap = () => {
  let x = 3452345;
  // let count = 0;

  // do {
  //   x /= 10;
  //   count++;
  // } while (x >= 1)
  // console.log(count);

  console.log(
    x.toString(),
    "" + x, //concatenation
    `${x}`, //interpolation
    String(x).length.toString(),
  );
};

const isSpecialNumberWrap = () => {
  function isSpecialNumber(n) {
    const specialNumber = "012345";
    const numberString = String(n);
    let string = "";

    for (let i = 0; i < numberString.length; ) {
      string += numberString[i];
      if (!specialNumber.includes(numberString[i])) {
        string += " ";
        break;
      }
      i++;
    }
    if (string == numberString) {
      return "Special!!";
    }
    return "NOT!!";
  }
  console.log(isSpecialNumber(126));
};

const isTidyWrap = () => {
  function isTidy(n) {
    const numberString = String(n);
    let numberCheck = "";

    for (let i = 1; i <= numberString.length; i++) {
      if (
        numberString[i - 1] <= numberString[i] ||
        numberString[i] === undefined
      ) {
        numberCheck += numberString[i - 1];
      }
    }

    if (numberString == numberCheck) {
      return true;
    }
    return false;
  }

  console.log(isTidy(124444456));
};

const isJumpingFirstAttemptWrap = () => {
  function isJumping(n) {
    if (String(n).length === 1) {
      return "JUMPING";
    }
    let previous = 0;
    for (let digit of String(n)) {
      if (
        previous - digit !== 1 &&
        previous - digit !== -1 &&
        typeof previous !== "number"
      ) {
        return "NOT JUMPING";
      }
      previous = digit;
    }
    return "JUMPING";
  }

  console.log(isJumping(3));
};

const isJumpingRefinedWrap = () => {
  function isJumping(n) {
    const str = String(n);

    for (let i = 1; i < str.length; i++) {
      const diff = str[i] - str[i - 1];

      if (diff !== 1 && diff !== -1) {
        return "NOT JUMPING";
      }
    }

    return "JUMPING";
  }
  console.log(isJumping(3));
};

const stringPadRepeatTrimWrap = () => {
  let string = "4 30 8 ";

  console.log(
    string.repeat(4),
    "\n",
    string.padStart(20),
    "\n", //              4 30 8
    string.padEnd(20, "**** "),
    "\n",
    string.trim(),
    "\n", //trimStart, trimEnd
    string.replaceAll(" ", ""),
    "\n", //.replace(' ', '') - substitute only one
  );
};

const isLetterWrap = () => {
  function isLetter(char) {
    return char.toLowerCase() !== char.toUpperCase(); //check is there inputed char as letter
  }

  console.log(isLetter("a"), isLetter("1"));
};

const makeAbbrWrap = () => {
  function makeAbbr(words) {
    let abbr = words[0].toUpperCase();

    for (let i = 1; i < words.length; i++) {
      if (words[i - 1] === " ") {
        abbr += words[i].toUpperCase();
      }
    }

    return abbr;
  }

  console.log(makeAbbr("Mate academy"));
  console.log("\x20/"); // ' ' - spacing
};

const stringSearchMethodsWrap = () => {
  let label = "Mate academy";
  console.log(label.toLowerCase().includes("mate")); //true
  console.log(label.startsWith("mate")); //false
  console.log(label.endsWith("emy")); //true
  console.log(label.indexOf("e", 2)); //3
  console.log(label.indexOf("a", 4)); //5
  console.log(label.lastIndexOf("academy")); //5
  console.log("word".slice(-3, -1));
};

const sliceExamplesWrap = () => {
  let number = "My number is 2565930";
  console.log(`Your number is ${number.slice(13)}`);
  console.log("robot".slice(3), "robot".slice(0, 3));
};

const scrollingTextFirstAttemptWrap = () => {
  function scrollingText(word) {
    let wordUpperCase = word.toUpperCase();
    let result = [];

    for (let i = 0; i < wordUpperCase.length; i++) {
      result.push(wordUpperCase);
      wordUpperCase = wordUpperCase.slice(1) + wordUpperCase.slice(0, 1);
    }
    return result;
  }

  console.log(scrollingText("fork"));
};

const scrollingTextRefinedWrap = () => {
  function scrollingText(word) {
    const result = [];

    for (let i = 0; i < word.length; i++) {
      const part = word.slice(i) + word.slice(0, i);

      result.push(part.toUpperCase());
    }

    return result;
  }

  console.log(scrollingText("fork"));
};

const forOfCharsWrap = () => {
  const string = "banana";

  for (let ch of string) {
    console.log(ch);
  }
};

const functionsIntroWrap = () => {
  function sum(a, b = 2) {
    console.log(a, b);
  }
  sum(2);

  //first way of asignment function to variable.
  let operation = function (a = 0, b = 0, ...args) {
    console.log(args);
    return a + b;
  };

  //second way of asignment function to variable.
  let operation2 = (a = 0, b = 0, ...args) => {
    console.log(args);
    return a + b;
  };

  //third way of asignment function to variable.
  let operation3 = (a = 0, b = 0, ...args) => a + b;

  let operation4 = (a) => a + 10;

  console.log(
    operation(1, 2),
    operation2(1, 2),
    operation3(1, 2),
    operation4(1),
  );

  let square = function (a) {
    return a * a;
  };
  let square2 = (a) => a * a;

  let getString = () => {
    const jobTitle = "I am a programmer";
    return jobTitle;
  };
  console.log(square(3), square2(3), getString());
};

const switchCaseBasicsWrap = () => {
  const count = 2;

  if (count === 1) {
    console.log("One");
  } else if (count === 2) {
    console.log("Two");
  } else {
    console.log("Many");
  }
};

const switchFallthroughWrap = () => {
  function getName(count) {
    switch (count) {
      case 10:
      case 20:
        return "One or Two";
      default:
        return "Many";
    }
  }
  console.log(getName(30));
};

const findCalculationTypeWrap = () => {
  function findCalculationType(a, b, res) {
    switch (res) {
      case a + b:
        return "addition";
      case a - b:
        return "subtraction";
      case a / b:
        return "division";
      case a * b:
        return "multiplication";
    }
  }

  console.log(findCalculationType(2, 3, 5));
};

const switchTrueWrap = () => {
  function getName(count) {
    switch (true) {
      case count < 2:
        return "One";

      default:
        return "Many";
    }
  }
  console.log(getName(1));

  console.log(5 === 5 > 4);
};

const typeConversionTruthyFalsyWrap = () => {
  //false, '', 0, NaN, 0n, 4, undefined
  // [], () => {}, {} - true

  const value = 0;

  if (value) {
    console.log(+Boolean(value), +!!value);
  }
};

const reinventAndOrWrap = () => {
  const or = (a, b) => (a ? a : b);

  console.log(or(3, 3), or(3, 4), or(4, 3), or(4, 4));

  const and = (a, b) => (!a ? a : b);

  console.log(and(3, 3), and(3, 4), and(4, 3), and(4, 4));

  console.log(0 || (null && 13) || false);

  const name = "" || "No name";

  name && console.log(name);
};

const canTheyBookWrap = () => {
  function canTheyBook(adultsCount = 0, childrenCount = 0, babiesCount = 0) {
    const withoutBabiesCapability =
      !babiesCount && adultsCount + childrenCount <= 8;
    const withBabiesCapability =
      babiesCount > 0 &&
      babiesCount <= adultsCount &&
      adultsCount + childrenCount + babiesCount <= 9;
    const hasEnoughAdults =
      childrenCount + babiesCount <= 2 * adultsCount && adultsCount > 0;

    return (withoutBabiesCapability || withBabiesCapability) && hasEnoughAdults;
  }

  console.log(canTheyBook(2, 3, 1));
};

const recommendRoomWrap = () => {
  function recommendRoom(adultsCount = 0, childrenCount = 0, babiesCount = 0) {
    const guestsQuantity = adultsCount + childrenCount + babiesCount;

    switch (true) {
      case guestsQuantity <= 4:
        return "small room";

      case babiesCount && guestsQuantity === 5:
        return "small room + extra bed";

      case guestsQuantity <= 8:
        return "big room";

      default:
        return "big room + extra bed";
    }
  }

  console.log(recommendRoom(2, 3, 1));
};

const printInfoPositionalArgsWrap = () => {
  const firstName1 = "Misha";
  const lastName1 = "Markus";
  const age1 = 39;

  const firstName2 = "Masha";
  const lastName2 = "Kushner";
  const age2 = 45;

  function printInfo(firstName, lastName, age) {
    console.log(`User ${firstName} ${lastName} is ${age}`);
  }

  printInfo(firstName1, lastName1, age1);
  printInfo(firstName1, lastName2, age2);
};

const printUserInfoObjectArgWrap = () => {
  const user1 = {
    firstName: "Misha",
    lastName: "Hrynko",
    age: 39,
  };

  const user2 = {
    firstName: "Masha",
    lastName: "Kushner",
    age: 45,
  };

  function printUserInfo(u) {
    console.log(`User ${u.firstName} ${u.lastName} is ${u.age}`);
  }

  printUserInfo(user1);
  printUserInfo(user2);
};

const shorthandPropertyWrap = () => {
  //some Instance of shortened value

  const age = 30;
  const user = {
    // age: 25,
    // age: age,
    age,
  };
  console.log(user); // {age: 30}
};

const computedKeysBasicWrap = () => {
  const namePrefix = "first";
  const surnamePrefix = "last";
  const user3 = {
    [namePrefix + "Name"]: "Liana",
    [surnamePrefix + "Name"]: "Nicklson",
  };

  user3[namePrefix + "Name"] = "Iliana";
  console.log(
    `Hi ${user3[namePrefix + "Name"]} ${user3[surnamePrefix + "Na" + "me"]}`,
  );

  delete user3[namePrefix + "Name"];

  console.log(user3);
};

const editingAddingDeletingPropsWrap = () => {
  /// Considering of some example ///

  const user4 = {
    firstName: "John",
    lastName: "Smith",
    age: 20,
  };

  //editing
  user4.age = 21;
  user4["firstName"] = "Michael";

  console.log(
    user4.firstName, //Michael
    user4.age, //21
  );

  //adding
  user4.isMarried = false;
  user4["hasJob"] = true;

  console.log(user4);
  /*
  {
  age: 21
  firstName: "Michael"
  hasJob: true
  isMarried: false
  lastName: "Smith"
  }
  */

  delete user4.age;
  delete user4["hasJob"];

  console.log(user4);
};

const addFullNameWrap = () => {
  const user1 = {
    firstName: "Misha",
    lastName: "Hrynko",
    age: 39,
  };

  function addFullName(user) {
    user.fullName = `${user.firstName} ${user.lastName}`;
  }
  addFullName(user1);

  console.log(user1);
};

const getOutdatedWrap = () => {
  const robots = [
    { coreVersion: 9 },
    { coreVersion: 13 },
    { coreVersion: 16 },
    { coreVersion: 9 },
    { coreVersion: 14 },
  ];

  function getOutdated(robots, newVersion) {
    let outdated = [];
    for (let i = 0; i < robots.length; i++) {
      robots[i].coreVersion < newVersion && outdated.push(i);
    }
    return outdated;
  }

  console.log(getOutdated(robots, 14));
};

const propertyExistenceChecksWrap = () => {
  const user = {
    firstName: "Misha",
    lastName: "Hrynko",
    age: 39,
    isMarried: undefined,
  };

  const key = "toString";

  // if (user[key] !== undefined) {
  //   console.log('Property exists');
  // }

  if (key in user) {
    console.log("Property exists"); //Property exists
  }

  if (Object.hasOwn(user, key)) {
    console.log("Property exists"); // nothing, coz it checks your own keys.
  }
};

const splitNameWrap = () => {
  const someValue = "Paul Walker";
  const parts = someValue.split(" ");
  console.log(parts);
};

const objectKeysValuesEntriesWrap = () => {
  const user = {
    firstName: "Misha",
    lastName: "Hrynko",
    age: 39,
    isMarried: true,
  };

  user.x = 1;

  for (const key in user) {
    console.log(key, user[key]);
  }

  console.log(Object.keys(user));

  for (const key of Object.keys(user)) {
    console.log(key, user[key]);
  }

  for (const value of Object.values(user)) {
    console.log(value);
  }

  for (const entry of Object.entries(user)) {
    console.log(entry[0], entry[1]);
  }
  console.log(Object.entries(user));
};

const countBoxesWrap = () => {
  function countBoxes(boxes) {
    let check = {};
    for (let box of boxes) {
      check[box] = 0;
    }
    for (const key of Object.keys(check)) {
      for (let box of boxes) {
        if (box === key) {
          check[key]++;
        }
      }
    }

    return check;
  }
  console.log(countBoxes("basdffd"));
};

const compareRobotsWrap = () => {
  const compareRobots = (robot1, robot2) => {
    const results = [];
    for (const key of Object.keys(robot1)) {
      if (key === "serialNo") continue;
      if (robot1[key] === robot2[key]) {
        results.push(true);
      } else {
        results.push(false);
      }
    }
    for (const key of Object.keys(robot2)) {
      if (key === "serialNo") continue;
      if (robot2[key] === robot1[key]) {
        results.push(true);
      } else {
        results.push(false);
      }
    }
    let final;
    for (let result of results) {
      if (result) {
        final = true;
      } else {
        final = false;
      }
    }
    return final;
  };

  const charlie = { serialNo: 1, chipVer: 12 };

  const lordy = { serialNo: 2, chipVer: 12 };
  compareRobots(charlie, lordy); // true

  const paul = { serialNo: 3, chipVer: 15 };
  compareRobots(paul, charlie); // false

  const mike = { serialNo: 4, chipVer: 12, wheels: 1 };
  compareRobots(mike, charlie); // false

  const max = { serialNo: 5, engineVer: 12 };
  compareRobots(max, charlie); // false

  const steve = { serialNo: 6 };
  compareRobots(steve, charlie); // false
  console.log(compareRobots(steve, charlie));
  console.log(Object.keys(charlie));

  console.log(charlie);
};

const getTriathlonDistanceWrap = () => {
  function getTriathlonDistance(distance) {
    let triathlon = {};
    const entireWay = 226.31;
    let kmLeft = `${(entireWay - distance).toFixed(2)} to go!`;
    if (distance === 0) return "Starting Line... Good Luck!";

    switch (true) {
      case distance === 0:
        return "Starting Line... Good Luck!";

      case distance < 3.86:
        triathlon.swim = kmLeft;
        return triathlon;

      case distance < 184.11:
        triathlon.bike = kmLeft;
        return triathlon;

      case distance < entireWay:
        triathlon.run = kmLeft;
        return triathlon;
      default:
        return "You're done! Stop running!";
    }
  }
  console.log(getTriathlonDistance(226.3));

  console.log(Object.is(4, NaN));
};

const randomNumberInRangeWrap = () => {
  const randomNumber = (min, max) => {
    const result = (max - min) * Math.random() + min;
    return Math.trunc(result);
  };

  console.log(
    randomNumber(3, 5),
    randomNumber(4, 5),
    randomNumber(5, 9),
    randomNumber(1, 8),
    randomNumber(2, 6),
  );
};

const wordIncludesSliceIndexOfWrap = () => {
  let word = "word";
  console.log(word.includes("o", 0), word.slice(), word.indexOf("ke"));
};

const funcCheckDefaultParamWrap = () => {
  const funcCheck = (param) => param;
  console.log(funcCheck());
};

const colorStonesWrap = () => {
  function colorStones(stones) {
    let count = 0;
    for (let i = 0; i < stones.length; i++) {
      if (stones[i - 1] === stones[i]) {
        count++;
      }
    }
    return count;
  }

  console.log(colorStones("aabbccdd"));
};

const countNextSmallerWrap = () => {
  function countNextSmaller(numbers) {
    let counts = [];

    for (let i = 0; i < numbers.length; i++) {
      let count = 0;
      for (let n = i; n < numbers.length; n++) {
        if (numbers[i] > numbers[n]) {
          count++;
        }
      }
      counts.push(count);
    }
    return counts;
  }

  console.log(countNextSmaller([5, 4, 3, 2, 1]));
};

const getProductIdWrap = () => {
  function getProductId(url) {
    let infoWithoutUrl = url.split("-p-").at(-1);
    const choppedPart = 14;
    let id = infoWithoutUrl.slice(0, -choppedPart);
    return id;
  }

  console.log(
    getProductId(
      "http://www.exampleshop.com/letter-p-book-stand-p-192837-11112011.html",
    ),
  );
  console.log(
    "http://www.exampleshop.com/letter-p-book-stand-p-192837-11112011.html".lastIndexOf(
      "-p-",
    ),
  );
};

const getLeadersWrap = () => {
  function getLeaders(numbers) {
    let result = [];

    for (let i = 0; i < numbers.length; i++) {
      let sum = 0;

      for (let j = i; j < numbers.length; j++) {
        if (j === i) continue;

        sum += numbers[j];
      }

      if (numbers[i] > sum) {
        result.push(numbers[i]);
      }
    }

    return result;
  }

  console.log(getLeaders([26, 5, 3, 4, 9, 3]));
};

const getArrayProductWrap = () => {
  function getArrayProduct(numbers) {
    let result = [];

    for (let i = 0; i < numbers.length; i++) {
      let product = 1;

      for (let j = 0; j < numbers.length; j++) {
        if (j === i) continue;

        product *= numbers[j];
      }

      result.push(product);
    }

    return result;
  }

  console.log(getArrayProduct([1, 2, 3, 4]));
};

const getRowWeightsFirstAttemptWrap = () => {
  function getRowWeights(people) {
    let result = [];
    let oddAmount = 0;
    let evenAmount = 0;
    for (let i = 0; i < people.length; i++) {
      if (i === 1 || i % 2 === 1) {
        evenAmount += people[i];
      }

      if (i % 2 === 0) {
        oddAmount += people[i];
      }
    }
    result.push(oddAmount);
    result.push(evenAmount);

    return result;
  }

  console.log(getRowWeights([10, 5, 15, 5]));

  console.log(0 % 2);
};

const getRowWeightsRefinedWrap = () => {
  function getRowWeights(people) {
    let result = [0, 0];

    for (let i = 0; i < people.length; i++) {
      result[i % 2] += people[i];
    }

    return result;
  }

  console.log(getRowWeights([10, 5, 15, 5]));
};

const getKillerWrap = () => {
  function getKiller(suspects, dead) {
    let mostlySuspects = [];
    let coincidences = [];

    for (const entrie of Object.entries(suspects)) {
      mostlySuspects.push(entrie[0]);
      let sum = 0;
      for (let i = 0; i < entrie[1].length; i++) {
        for (let j = 0; j < dead.length; j++) {
          if (entrie[1][i] === dead[j]) {
            sum++;
          }
        }
      }
      coincidences.push(sum);
    }

    let comparison = 0;
    let resultNum = 0;
    for (let l = 0; l < coincidences.length; l++) {
      if (coincidences[l] > comparison) {
        comparison = coincidences[l];
        resultNum = l;
      }
    }

    return comparison > 0 ? mostlySuspects[resultNum] : undefined;
  }
  const perpetrators = {
    Johnny: ["David", "Kyle", "Lucas"],
    Peter: ["Keel", "Jan"],
    James: ["Jacob", "Bill", "Lucas"],
  };
  console.log(getKiller(perpetrators, ["Paul", "Peel"]));
};

const referenceEqualityWrap = () => {
  const myName = "Misha";
  let myAge = 39;

  let me = {
    name: "Misha",
    age: 39,
  };

  let guest = me;

  guest.age = 12;

  console.log(me.age, guest.age);
};

const referenceIncrementWrap = () => {
  const myFriend = {
    name: "John",
    age: 25,
  };

  let guest = myFriend;

  guest.age++;
  // guest.age += 1;
  // guest.age = guest.age + 1;
  // guest.age = #1.age + 1;
  // guest.age = 25 + 1;
  // guest.age = 26;
  // #1.age = 26;

  guest = null;

  console.log(myFriend.age);
};

const makeRobotPairWrap = () => {
  const charlie = { name: "Charlie" };
  const joy = { name: "Joy" };
  const lordy = { name: "Lordy" };

  const robotJay = { serial: "8f7a4be4-e8ee-4870-a40a-caa53e3e5860" };
  const robotRoby = { serial: "241f9700-6e15-4122-a88a-5380686d0faf" };

  function makeRobotsPair(robot1, robot2) {
    const partner = null;

    robot1.partner = robot2 || null;
  }

  makeRobotsPair(robotJay, robotRoby);

  console.log(robotJay.partner === robotRoby);

  makeRobotsPair(charlie);

  console.log(charlie.partner);

  const a = { age: 1 }; // #1
  const b = { age: 1 }; // #2

  const c = a; // #1

  console.log(a === b); //false, coz this is 2 different objects with same value
  console.log(a === c); //true, coz this is link on the same object #1
};

const objectAsReferenceInOtherObject = () => {
  const bob = {
    name: "Bob",
    surname: "Smith",
    partner: null,
  };

  const alice = {
    name: "Alice",
    surname: "Black",
    partner: null,
  };

  function marry(person1, person2) {
    if (person1.partner) {
      person1.partner.partner = null;
    }
    if (person2.partner) {
      person2.partner.partner = null;
    }

    person1.partner = person2;
    person2.partner = person1;
  }

  marry(bob, alice);
  bob.partner.surname = bob.surname;

  marry(bob, {});

  bob.partner.surname = bob.surname;

  console.log(bob.partner.name, bob.partner.surname);
  console.log(alice.partner);
};

const cloningExamples = () => {
  const bob = {
    name: "Bob",
    surname: "Smith",
    partner: null,
  };

  function clone(source) {
    // const copy = {};

    // for (const key in source) {
    //   copy[key] = source[key];
    // }

    // return copy;
    return Object.assign({}, source, { x: 123 });
  }

  const bobCopy = clone(bob);

  console.log(bobCopy === bob);
  console.log(bobCopy);
};

const upgrateRobotWrap = () => {
  const kobi = {
    chipVer: 9,
    serialNo: 413,
    wheels: 2,
  };

  const parts = [{ wheels: 6 }, { chipVer: 16 }, { displays: 2 }];

  function upgradeRobot(robot, parts) {
    for (const part of parts) {
      Object.assign(robot, part);
    }
  }

  upgradeRobot(kobi, parts);

  console.log(kobi);
};

const inverseRobotWrap = () => {
  const kolli = { Kolli: "name", 123: "chipVer", 3: "wheels" };
  const robert = { Robert: "name", 123: "chipVer", 113: "chipVer" };

  const copy = {};

  function inverseRobot(robot) {
    for (const [value, key] of Object.entries(robot)) {
      return Object.assign(copy, { [key]: value });
    }
  }

  inverseRobot(kolli);

  console.log(copy);
};

const objValuesDemonstration = () => {
  const myObj = { a: 10, b: 20, c: 30 };

  const array = [10, 20, 30];

  console.log(Object.values(myObj), array); // Output: [10, 20, 30]
};

function generateChartWrap() {
  function generateChart(statistics) {
    // write code here
    const WHOLE_PIE_DEGREES = 360;

    let totalAmount = 0;

    // for (value of Object.values(statistics)) {g
    //   totalAmount += value;
    // }
    totalAmount = Object.values(statistics).reduce((sum, num) => sum + num, 0);

    for (const key in statistics) {
      statistics[key] = Math.round(
        (WHOLE_PIE_DEGREES * statistics[key]) / totalAmount,
      );
    }

    return statistics;
  }

  console.log(generateChart({ cleaner: 2, driver: 8 }));
}

function objectDestructuring() {
  const bob = {
    name: "Bob",
    surname: "Smith",
    partner: null,
  };
  // const { name } = bob;
  // console.log(name);

  const bobCopy = clone(bob);

  // function clone(source) {
  //   const { name: firstName = '', surname, age = 18 } = source;
  function clone({ name: firstName = "", age = 18, ...rest }) {
    console.log(rest);
    return {
      // ...source,
      // name: source.name,
      // surname: source.surname,
      // name: name,
      name: firstName,
      age,
      x: 123,
      // ...{ partner: 1, b: 2 },
    };
  }

  console.log(bobCopy);
}

const functionIsAnObject = () => {
  const user = () => {
    console.log("called an object 'user'");
  };

  user.firstName = "Bob";
  user["lastName"] = "Smyth";
  user.age = 39;

  printInfo(user);

  function printInfo({ firstName, lastName, age = 0 }) {
    const message = `!!!${firstName} ${lastName} is ${age}!!!`;

    console.log(message);
  }

  user();
  const array = [];

  array[0] = 1;
  array[1] = 1;

  console.log(array);
};

const statefulObject = () => {
  const exState = { foo: "bar", bar: "foo" };
  const exActions = [
    {
      type: "addProperties",
      extraData: {
        name: "Jim",
        hello: "world",
      },
    },
    {
      type: "removeProperties",
      keysToRemove: ["bar", "hello"],
    },
    {
      type: "addProperties",
      extraData: { another: "one" },
    },
    {
      type: "clear", // the state should become empty after performing this action
    },
  ];

  function transformState(state, actions) {
    for (const action of actions) {
      if (action.type === "addProperties") {
        for (const key in action.extraData) {
          state[key] = action.extraData[key];
        }
      }

      if (action.type === "removeProperties") {
        for (const key of action.keysToRemove) {
          delete state[key];
        }
      }

      if (action.type === "clear") {
        for (const key in state) {
          delete state[key];
        }
      }
    }
  }

  transformState(exState, exActions);

  console.log(exState);
};

const transformStateWithClonesWrap = () => {
  function transformStateWithClones(state, actions) {
    const stateHistory = [];

    for (const action of actions) {
      switch (action.type) {
        case "addProperties":
          addProperties(state, action.extraData);
          break;

        case "removeProperties":
          removeProperties(state, action.keysToRemove);
          break;

        default:
          clearProperties(state);
          break;
      }
      stateHistory.push({ ...state });
    }

    return stateHistory;
  }

  function addProperties(state, extraData) {
    Object.assign(state, extraData);
  }

  function removeProperties(state, keysToRemove) {
    for (const key of keysToRemove) {
      delete state[key];
    }
  }

  function clearProperties(state) {
    for (const key in state) {
      delete state[key];
    }
  }

  const state = {
    foo: "bar",
    bar: "foo",
  };

  const stateHistory = transformStateWithClones(state, [
    {
      type: "addProperties",
      extraData: { name: "Jim", hello: "world" },
    },
    {
      type: "removeProperties",
      keysToRemove: ["bar", "hello"],
    },
    {
      type: "addProperties",
      extraData: { another: "one" },
    },
  ]);

  console.log(stateHistory);
};

const objectMethods = () => {
  const bob = {
    firstName: "Bob",
    lastName: "Smyth",
    age: 39,

    // print2: function() { ... }
    print2() {
      const { firstName, lastName, age = 0 } = this;
      const message = `!!!!${firstName} ${lastName} is ${age}!!!`;

      console.log(message);
    },
  };

  // const bob2 = {
  //   firstName: 'Bob2',
  //   lastName: 'Smyth',
  //   age: 39,

  //   print: printInfo,
  // };

  // printInfo(123);
  // bob.print = printInfo;
  bob.print2();
  // bob2.print();

  // function printInfo() {
  //   const { firstName, lastName, age = 0 } = this;
  //   const message = `!!!!${firstName} ${lastName} is ${age}!!!`;

  //   console.log(message);
  // }
};

const computedProperties = () => {
  const admin = {
    get fullName() {
      //never to be some parameters
      return `${this.firstName} ${this.lastName}`;
    },

    set fullName(value) {
      const parts = value.split(" ");

      if (parts.length < 2) {
        return;
      }

      this.firstName = parts[0];
      this.lastName = parts[1];
    },

    firstName: "Bob",
    lastName: "Smith",

    getFullName() {
      return `${this.firstName} ${this.lastName}`;
    },
  };

  congratulate(admin);
  admin.fullName = "Alice Black";
  // admin.firstName = 'Alice';
  // admin.lastName = 'Black';
  congratulate(admin);

  function congratulate(user) {
    console.log(`Hi, ${user.fullName}`);
  }

  console.log(admin.firstName);
};

const makeRobotWrap = () => {
  function makeRobot(name, wheels, version) {
    const robot = {
      name,
      version,
      wheels,

      get info() {
        return `name: ${this.name}, chip version: ${this.version}, wheels: ${this.wheels}`;
      },

      coords: {
        x: 0,
        y: 0,
      },

      get location() {
        return `${this.name}: x=${this.coords.x}, y=${this.coords.y}`;
      },

      goForward(step = 1) {
        if (step < 0) {
          return;
        }

        this.coords.y += step;

        return this;
      },

      goBack(step = 1) {
        if (step < 0) {
          return;
        }

        this.coords.y -= step;

        return this;
      },

      goRight(step = 1) {
        if (step < 0) {
          return;
        }

        this.coords.x += step;

        return this;
      },

      goLeft(step = 1) {
        if (step < 0) {
          return;
        }

        this.coords.x += step;

        return this;
      },

      evacuate() {
        this.coords.x = 1400;
        this.coords.y = 500;

        return this;
      },
    };

    return robot;
  }

  const mike = makeRobot("Mike", 3, 1.54);
  mike.goForward(2).goLeft().evacuate();
  console.log(mike.info, mike.location);
};

const arrayCreating = () => {
  const words = ["one", "two", "three"];
  const numbers = [1, 3, 1, 5, 2, 1, 4];

  console.log(words, numbers);
  console.log([]);
  console.log(["Misha", 38, true]); //tuple - rare

  const numbers2 = new Array(1, 3, 1, 5, 2, 1, 4);
  const numbers3 = Array(1, 3, 5);

  console.log(numbers2, numbers3);

  const userName = "Misha";

  console.log(
    userName.split(""),
    [...userName], ///userName can be also the array
    Array.from(userName),
  );

  for (let i = 0; i < words.length; i++) {
    console.log(words[i]);
  }

  for (const n of numbers) {
    console.log(n);
  }
};

const calculateCostWrap = () => {
  const bucket = {
    display: 20,
    wheel: 100,
    cpu: 40,
  };

  const products = {
    amazobot: {
      wheel: 12.5,
    },
    robozetka: {
      display: 56.2,
      cpu: 150,
    },
  };

  function calculateCost(bucket, products) {
    let totalAmount = 0;

    for (const shop in products) {
      const productsShop = products[shop];
      for (const unit in products[shop]) {
        if (bucket[unit] !== undefined) {
          const productsCost = productsShop[unit];
          const productsCalc = productsCost * bucket[unit];
          totalAmount += productsCalc;
        }
      }
    }

    return totalAmount;
  }
  console.log(calculateCost(bucket, products));
};

const modifyingArray = () => {
  const numbers = [0, 1, 2, 3, 4];

  console.log(numbers);
  numbers[2] = 99;
  numbers[numbers.length] = 99;
  numbers.push(100, 101, 102);
  numbers.unshift(100, 101, 102);
  const n = numbers.pop();
  const x = numbers.shift();
  console.log(x);
  numbers.length = numbers.length - 1;
  console.log(numbers);
  console.log(n);
  console.log([1, 23, ...numbers]);
  console.log([].pop());
};

const reinventingArrayMethods = () => {
  numbers = [1, 2, 3, 4];

  numbers.push = function (...elements) {
    for (const element of elements) {
      this[this.length] = element;
    }

    return this.length;
  };

  numbers.pop = function () {
    if (this.length === 0) {
      return undefined;
    }

    const poppedNum = this[this.length - 1];

    this.length = this.length - 1;

    return poppedNum;
  };

  numbers.unshift = function (...args) {
    const unshiftedNumbers = [...args, ...this];

    Object.assign(this, unshiftedNumbers);

    return this.length;
  };

  numbers.shift = function () {
    if (this.length === 0) {
      return;
    }

    const deletedElement = this[0];

    for (let i = 1; i < this.length; i++) {
      this[i - 1] = this[i];
    }

    this.length--;

    return deletedElement;
  };

  console.log(numbers.slice(1));
  console.log([].shift());
};

const findingElementInArray = () => {
  const words = ["first", "name", "and", "last", "name"];

  console.log(words);

  console.log(
    words.includes("and"),
    words.includes("and", 3),
    words.includes("a"), //false - precise coinsidence
  );

  console.log(
    words.indexOf("name"), // 1
    words.indexOf("name", 3), // 4
  );

  console.log(
    words.lastIndexOf("name"), // 4
    words.lastIndexOf("name", 3), // 1
  );
};

const indexOfWrap = () => {
  const numbers = [5, 6, 1, 4, 2, 5];

  numbers.indexOf = function (searchElement, fromIndex = 0) {
    let index = fromIndex;

    // fromIndex -3 means the 3rd element from the end
    // this.length - 3 === -3 + this.length
    if (index < 0) {
      index += this.length;
    }

    // If the index is still negative, we set start iteration from 0
    if (index < 0) {
      index = 0;
    }

    for (let i = index; i < this.length; i++) {
      // We return an index of the element that is equal to the searchElement
      if (searchElement === this[i]) {
        return i;
      }
    }

    // If searchElement was not found we should return -1
    return -1;
  };

  console.log(numbers.indexOf(5, -2));
};

const includesWrap = () => {
  const numbers = [5, 6, 1, 4, 2, 5];

  numbers.includes = function (searchElement, fromIndex = 0) {
    let index = fromIndex;

    if (index < 0) {
      index += this.length;
    }

    if (index < 0) {
      index = 0;
    }

    for (let i = index; i < this.length; i++) {
      if (searchElement === this[i]) {
        return true;
      }
    }

    return false;
  };
};

const searchRobotWrap = () => {
  const robot = {
    name: "Sundar",
  };
  const workPlaces = [
    {
      name: "mate academy",
      staff: ["Roma", "Misha", "Yura"],
    },
    {
      name: "Google",
      staff: ["Larry", "Sergey", "Sundar"],
    },
  ];

  const searchRobot = (robot, workPlaces) => {
    for (const workPlace of workPlaces) {
      if (workPlace.staff.includes(robot.name)) {
        return workPlace.name;
      }
    }
  };

  console.log(searchRobot(robot, workPlaces));
};

const splitJoinSliceMethods = () => {
  const phrase = "My name is Misha Grinko from Odesa";
  const words = phrase.split(" ", 4);

  console.log(words);
  console.log(words.join("---"));

  console.log(words.slice(1));

  const numbers = [1, 2, 3, 4, 5];

  console.log(numbers.slice(-900, 1));
};

const sliceReinvention = () => {
  const numbers = [5, 6, 1, 4, 2, 5];

  numbers.slice = function (startIncludeIndex = 0, lastIndex = this.length) {
    let index = startIncludeIndex;

    if (index < 0) {
      index += this.length;

      if (index < 0) {
        index = 0;
      }
    }

    let endIndex = lastIndex;

    if (endIndex >= this.length) {
      endIndex = this.length;
    }

    if (endIndex < 0) {
      endIndex += this.length;
    }

    const slicedArray = [];
    let count = 0;

    for (; index < endIndex; index++) {
      slicedArray[count] = this[index];
      count++;
    }

    return slicedArray;
  };

  console.log(numbers.slice(1, 2));
};

const sliceCorrectPlayback = () => {
  numbers.slice = function (start = 0, end = this.length) {
    // if we don't pass start or end we should take all the elements

    // if start or end are out of the range for current array (< 0 or > this.length)
    // we should normalize them not to iterate non existing indexes
    const normalizedStart = normalize(start, this.length);
    const normalizedEnd = normalize(end, this.length);

    const result = [];

    // We take only elements from a given range
    for (let i = normalizedStart; i < normalizedEnd; i++) {
      result[result.length] = this[i];
    }

    return result;
  };

  function normalize(index, length) {
    // If the index is too large then return the length
    if (index > length) {
      return length;
    }

    let normalizedIndex = index;

    // index -3 means the 3rd element from the end
    // it is (this.length - 3) or (-3 + this.length)
    // so we add this.length to negative index
    if (normalizedIndex < 0) {
      normalizedIndex += length;
    }

    // If the index is still negative (after adding this.length)
    // we set it to 0
    if (normalizedIndex < 0) {
      normalizedIndex = 0;
    }

    return normalizedIndex;
  }
};

const joinReinvention = () => {
  const numbers = [1, 2, 3, 4, 5];

  numbers.join = function (separator = ",") {
    let result = "";

    for (let i = 0; i < this.length; i++) {
      if (i > 0) {
        result += separator;
      }

      let part = this[i];

      if (part === null || part === undefined) {
        part = "";
      }

      result += part;
    }

    return result;
  };

  console.log(numbers.join(""));
  console.log(isNaN(undefined));
  const result = "";
  result += numbers;
  console.log();
};

const noMoreWordsWrap = () => {
  const wish = `I want a short stylish haircut, like my brother's`;

  function getOrder(wish, wordsCount) {
    const splitedWish = wish.split(" ");
    const slicedWish = splitedWish.slice(0, wordsCount);
    const result = slicedWish.join(" ");

    return result;
  }
};

const mutatingAndNonmutatingMethods = () => {
  "use strict";

  const numbers = [3, 1, 12, 5, 2, 3, 4];
  let result;

  console.log(numbers);

  /* Mutating methods */
  // result = numbers.push(100, 200, 300);
  // result = numbers.unshift(100, 200, 300);
  // result = numbers.pop();
  // result = numbers.shift();

  // result = numbers.splice(2, 3, 200, 300); //deletes el-s starting with index 2
  // result = numbers.fill('a', 2, 4); //replaces all values of array into parametr
  // result = numbers.reverse();
  // result = numbers.sort(); //by default sorts as strings, even int will be as string

  /* Non mutating methods */
  // result = numbers.includes(3);
  // result = numbers.indexOf(3);
  // result = numbers.lastIndexOf(3);
  // result = numbers.join('-');
  // result = numbers.slice(2, 5);

  // result = numbers.concat(100, ['x', 'y'], 200, 300);

  console.log("---------");
  //

  console.log(numbers);
  console.log(result);
};

const arrayCopying = () => {
  const numbers = [1, 2, 3, 4, 5];
  // const result = numbers.slice();
  // const result = numbers.concat();
  // const result = Array.from(numbers);
  const result = [...numbers.slice(0, 2), 100, 200, 300, ...numbers.slice(4)];

  result.push(999);

  console.log(numbers);
  console.log(result);
};

const libraryChaos = () => {
  const shelves = [
    ["Going Over", "Brazen"],
    ["The Enemy"],
    ["Followers", "Belle Epoque"],
  ];

  let result = "word";
  result = result.split("");

  console.log(shelves);
  console.log(result.reverse());
};

const reverseMessageWrap = () => {
  function reverseMessage(message) {
    const result = [];
    const splitedMessage = message.split(" ");

    for (const word of splitedMessage) {
      result.push(word.split("").reverse().join(""));
    }

    return result.join(" ");
  }
};

const arrayDestructuring = () => {
  const bob = {
    name: "Bob",
    surname: "Smith",
    age: 33,
    isMarried: true,
  };

  const song = "one two three four five";

  printArray(123, song.split(" "));

  function printArray(a, [x, , y = 999, ...otherWords]) {
    // const [x, , y = 999, ...otherWords ] = words;

    console.log(otherWords); //will be all beside first (x), second ( ), third (y) el-t
  }

  printObject(bob);

  function printObject({ name, age: x, ...props }) {
    // const { name, age: x, ...props } = user;

    console.log(props);
  }
};

const shopCart = () => {
  const order = "1 coca cola, 5 chicken nuggets, 20 egg";

  function makeOrderList(order) {
    const list = {};

    if (!order) {
      return list;
    }

    const products = order.split(", ");

    for (const product of products) {
      destructuredUnit(product.split(" "));
    }

    function destructuredUnit([value, ...key]) {
      list[key.join("_")] = +value;
    }

    return list;
  }

  console.log(makeOrderList(order));
};

const techCheck = () => {
  console.log([1, 2, 3, 4].slice(1, 3));
};

const callBacksWrap = () => {
  const examplArray = [1, 3, 5, 7];

  console.log(...examplArray);

  console.log(
    calculate(add, 6, 3), // 9
    calculate(subtract, 6, 3), // 3
    calculate(multiply, 6, 3), // 18
    // calculate(divide, 6, 3), // 2
    calculate((a, b) => a / b, 6, 3), // 2
  );

  function calculate(operation, a, b) {
    // switch (operation) {
    //   case 'add':
    //     return add(a, b);

    //   case 'subtract':
    //     return subtract(a, b);

    //   case 'multiply':
    //     return multiply(a, b);
    // }
    return operation(a, b);
  }

  function add(a, b) {
    return a + b;
  }

  function subtract(a, b) {
    return a - b;
  }

  function multiply(a, b) {
    return a * b;
  }

  function divide(a, b) {
    return a / b;
  }

  const getClientStatus = () => "vip";
  const status = getClientStatus();

  console.log(status);
};

callbackInALoop = () => {
  printValues([1, 2, 3]);
  printValues([10, 20, 30, 40, 50], (val, ind) => `${ind}: ${val}`);

  function printValues(values, format = (value) => `Value is ${value}`) {
    console.log("-----");

    for (let i = 0; i < values.length; i++) {
      // const message = `Value is ${values[i]}`;
      const message = format(values[i], i);

      console.log(message);
    }
  }
};

const iifeWrap = () => {
  (function (x, y) {
    console.log(x + y);
  })(2, 3);
};

const timersAndEventHandlers = () => {
  // document.addEventListener('click', () => {
  //   document.body.textContent = '123';

  //   // setTimeout(() => {
  //   //   document.body.textContent = '456'
  //   // }, 1000);

  //   const timerId = setInterval(() => {
  //     document.body.textContent = Date.now(); //ms from 01.01.1970
  //   }, 100);

  //   document.addEventListener('contextmenu', () => {
  //     clearInterval(timerId);
  //   });

  //   setTimeout(() => {
  //     clearInterval(timerId);
  //   }, 5000)
  // });

  const randomElement = document.querySelector("body");

  randomElement.addEventListener("click", (event) => {
    console.log(event.target);
  });
};

const filterAndCallback = () => {
  const candies1 = [
    "KitKat",
    "Nuts",
    "Lion",
    "Mars",
    "Snickers",
    "Bounty",
    "Nuts",
  ];
  const candies2 = [
    "Nuts",
    "Nuts",
    "Nuts",
    "Snickers",
    "Snickers",
    "Snickers",
    "Mars",
  ];

  const cantainsO = (candy) => candy.includes("o");
  const isLessThan5 = (candy) => candy.length < 5;

  function filter(items, callback) {
    let result = [];
    for (let i = 0; i < items.length; i++) {
      if (callback(items[i])) {
        result.push(items[i]);
      }
    }

    return result;
  }

  console.log(
    filter(candies1, cantainsO), //['Lion', 'Bounty']
  );

  console.log(
    filter(candies2, isLessThan5), //['Nuts', 'Nuts', 'Nuts', 'Mars'])
  );
};

const filterFactoryCallback = () => {
  const candies1 = [
    "Kitkat",
    "Nuts",
    "Lion",
    "Mars",
    "Snickers",
    "Bounty",
    "Nuts",
  ];

  function filter(candies, isGoodEnough) {
    const result = [];

    for (const candy of candies) {
      if (isGoodEnough(candy)) {
        result.push(candy);
      }
    }

    return result;
  }

  function createSizeFilter(size) {
    // const respectConditions = (candy) => {
    //   if (candy.length <= size) {
    //     return true;
    //   }
    // };

    // return respectConditions;
    return (candy) => candy.length <= size;
  }

  const isUpTo4 = createSizeFilter(4);
  const isUpTo6 = createSizeFilter(6);

  console.log(
    filter(candies1, isUpTo4), // ['Nuts', 'Lion', 'Mars', 'Nuts'];
    filter(candies1, isUpTo6), // ['Kitkat', 'Nuts', 'Lion', 'Mars', 'Bounty', 'Nuts'];
  );
};

const advancedCalculator = () => {
  const makeCalculator = () => {
    const calculator = {
      result: 0,

      operate(operation, value) {
        operation(this, value);

        return this;
      },

      reset() {
        this.result = 0;

        return this;
      },

      add(object, value) {
        object.result = object.result + value;
      },

      subtract(object, value) {
        object.result = object.result - value;
      },

      divide(object, value) {
        object.result = object.result / value;
      },

      multiply(object, value) {
        object.result = object.result * value;
      },
    };

    return calculator;
  };

  const upCalculator = makeCalculator();

  upCalculator
    .operate(upCalculator.add, 5)
    .operate(upCalculator.add, 5)
    .reset()
    .operate(upCalculator.subtract, 4)
    .operate(upCalculator.divide, 2)
    .operate(upCalculator.multiply, 2);

  console.log(upCalculator.result);
};

const sortNumbers = () => {
  const numbers = [4, 3, 6, 9, 1];

  numbers.sort((a, b) => a - b);
  console.log(numbers);
};

const romanToIntWrap = () => {
  function romanToInt(romanNum) {
    let int = 0;
    const romanArray = romanNum.split("");
    const intArray = [];

    const romanDecoding = {
      I: 1,
      V: 5,
      X: 10,
      L: 50,
      C: 100,
      D: 500,
      M: 1000,
    };

    for (let i = 0; i < romanArray.length; i++) {
      intArray.push(romanDecoding[romanArray[i]]);
    }

    for (let i = 0; i < intArray.length; i++) {
      int += intArray[i];

      if (intArray[i] > intArray[i - 1]) {
        int = int - intArray[i - 1] * 2;
      }
    }

    return int;
  }

  const randRomNum = "XIX";

  console.log(romanToInt(randRomNum));
  console.log("a" === "A");
};

const whoIsOnlineWrap = () => {
  function whoIsOnline(friends) {
    const status = {};

    for (const friend of friends) {
      switch (true) {
        case friend.status === "online" && friend.lastActivity <= 10:
          if (!("online" in status)) {
            status.online = [];
          }
          status.online.push(friend.username);
          break;

        case friend.status === "online" && friend.lastActivity > 10:
          if (!("away" in status)) {
            status.away = [];
          }
          status.away.push(friend.username);
          break;

        default:
          if (!("offline" in status)) {
            status.offline = [];
          }
          status.offline.push(friend.username);
          break;
      }
    }

    return status;
  }

  const myFriends = [
    {
      username: "Alice",
      status: "online",
      lastActivity: 10,
    },
    {
      username: "Lucy",
      status: "offline",
      lastActivity: 22,
    },
    {
      username: "Bob",
      status: "online",
      lastActivity: 104,
    },
  ];

  console.log(whoIsOnline(myFriends));
};

const countLetterInStringWrap = () => {
  function countLettersInString(str) {
    const result = {};

    for (const char of str) {
      result[char] = 1;
    }

    return result;
  }

  console.log(countLettersInString("abc"));
  console.log(typeof [1, 2]);
};

const arrayForEach = () => {
  const words = ["one", "two", "three", "four", "five", "six"];

  words.runForEach = function (callback) {
    console.log(this);

    for (let i = 0; i < this.length; i++) {
      callback(this[i], i, this);
    }
  };

  words.runForEach((item, index, items) => {
    console.log(item, index, items);
  });

  console.log("-------");

  words.forEach((item, index, items) => {
    console.log(item, index, items);
  });
};

const iterationMethods = () => {
  const words = ["one", "two", "three", "four", "five", "six"];

  function forEach(callback) {
    for (let i = 0; i < this.length; i++) {
      callback(this[i], i, this);
    }
  }

  // const result = words.forEach((word, index) => {
  //   console.log(words.length);
  // });
  // const result = words.map((word, index, items) => word.length + index);
  // const result = words.filter((word, index, items) => word.length > 3);
  // const result = words.find((word, index, items) => {
  //   console.log(word);

  //   return word.length > 8;
  // });
  // const result = words.some((word, index, items) => {
  //   console.log(word);

  //   return word.length > 3;
  // });
  const result = words.every((word, index, items) => {
    console.log(word);

    return word.length > 4;
  });

  console.log(result);
};

const filterWrap = () => {
  numbers = [0, 10, 20, 30];

  numbers.filter = function (callback) {
    const result = [];

    for (let i = 0; i < this.length; i++) {
      if (callback(this[i], i, this)) {
        result.push(this[i]);
      }
    }

    return result;
  };

  console.log(numbers.filter((item, index) => index > 0));
};

mapWrap = () => {
  console.log(parseInt("ff", 16));
  // 255 (lower-case hexadecimal)
  console.log(parseInt("1.9"));
  // 1 (decimal part is truncated)

  console.log(
    ["1", "2", "3"].map(parseInt),
    ["1", "2", "3"].map((str) => parseInt(str, 10)),
    parseInt("1", 0),
    ["1", "2", "3"].map(Number),
  );

  const arrayLike = {
    length: 3,
    0: 2,
    1: 3,
    2: 4,
    3: 5, //ignored, since length is 3
  };
  console.log(Array.prototype.map.call(arrayLike, (x) => x ** 2));
};

const someWrap = () => {
  const TRUTHY_VALUES = [true, "true", 1];

  function getBoolean(value) {
    if (typeof value === "string") {
      value = value.toLowerCase().trim();
    }

    return TRUTHY_VALUES.some((t) => t === value);
  }

  console.log(
    getBoolean(false), //false
    getBoolean("false"), //false
    getBoolean(1), //true
    getBoolean("true"), //true
  );

  const numbers = [3, -1, 4, 5, 6, 7];
  const isIncreasing = !numbers
    .filter((num) => num > 0)
    .some((num, idx, arr) => {
      if (idx === 0) return false;
      return num <= arr[idx - 1];
    });
  console.log(isIncreasing); //false
};

const countMatchingSocksWrap = () => {
  const numbers = [10, 10, 20, 30, 20];
  function countMatchingSocks(colors) {
    const socks = {};
    let totalSocksPairs = 0;

    for (const color of colors) {
      if (color in socks) {
        delete socks[color];
        totalSocksPairs++;
        continue;
      }

      socks[color] = 1;
    }

    return totalSocksPairs;
  }

  console.log(countMatchingSocks(numbers));
};

methodChaining = () => {
  const words = ["one", "two", "three", "four", "five", "six"];

  const result = words
    .map((word, index) => ({ name: word, index }))
    .filter(({ name, index }) => name.length > index)
    .find(({ name, index }) => name[index] === "o");

  console.log(result);
};

methodReduceWrap = () => {
  const words = ["one", "two", "three", "four", "five", "six"];

  const result = words
    // .map((word) => ({[word]: word.length}))
    .reduce((prev, item, index, items) => {
      // console.log(prev, item, 1)
      return { ...prev, [item]: index };
    }, {});

  console.log(result); //aggregation
};

const methodSort = () => {
  const rooms = [
    { name: "cantine", square: 18 },
    { name: "kitchen", square: 12 },
    { name: "living room", square: 25 },
    { name: "bedroom", square: 16 },
    { name: "childroom", square: 20 },
    { name: "wardrobe", square: 6 },
  ];

  const sortedRooms = [...rooms].sort((room1, room2) => {
    // return room1.name > room2.name ? 1 : -1;
    // return -room1.name.localeCompare(room2.name);
    return room1.square - room2.square;
  });

  console.log(sortedRooms === rooms); ///false , and true, without ...spread operator
};

const mimicSort = () => {
  let numbers = [1, 5, 26, 9, 4, 6, 13, 23, 23];

  numbers.sort = function (callback) {
    for (let i = 0; i < this.length - 1; i++) {
      const shouldSwap = callback
        ? callback(this[i], this[i + 1]) > 0
        : this[i].toString() > this[i + 1].toString();

      if (shouldSwap) {
        [this[i], this[i + 1]] = [this[i + 1], this[i]];
        i = i > 0 ? i - 2 : -1;
      }

      // if (i % (this.length - 2) === 0 && i !== 0) {
      //   i = -1
      // }
    }
    return this;
  };

  console.log(numbers.sort((a, b) => a - b));
  // let emptyArr = [];
  // const sum = ['a', 'b']
  // console.log(
  //   numbers = [...numbers, sum[1]],
  //   emptyArr = [sum[0], ...emptyArr]
  // );
};

const brainWarmUp = () => {
  function filterPeople(people) {
    return people.filter(({ firstName, lastName }) => {
      const result =
        firstName.length <= 4 && lastName.length > 8 ? true : false;

      return result;
    });
  }

  function getPersonById(id, people) {
    return people.find(({ id: idToFind }) => idToFind === id) || null;
  }
  let word = "name";
  console.log(word.at(-1), word.endsWith("e"));
};

const setterExamples = () => {
  const language = {
    set current(name) {
      this.log.push(name);
    },
    log: [],
  };

  language.current = "EN";
  language.current = "FA";
  language.current = "GE";

  console.log(language.log);
};

const convertToObjectWrap = () => {
  function convertToObject(sourceString) {
    return (
      sourceString
        // .replace(/\s+/g, '')
        .split(";")
        .map((style) => {
          const property = style.slice(0, style.indexOf(":")).trim();
          const value = style.slice(style.indexOf(":") + 1).trim();

          return [property, value];
        })
        .filter((style) => style[0].length > 0)
        .map(([property, value]) => ({ [property]: value }))
        .reduce((prev, current) => Object.assign(prev, current), {})
    );
  }

  const string = `
  background-color:      #fff;
-webkit-border-radius: 5px;
  border-radius     : 5px;
  border: 1px solid #e8e8e8;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  clear   : both       ;
  cursor: pointer;
  float: left;
  font-family: inherit;
      font-size: 14px;
  font-weight: 400;
  height: 42px;
  line-height:    40px;
  outline: 0;
  padding-left    : 18px;
  padding-right: 30px;
  ;

  ;
  position: relative;


  text-align: left !important;
  -webkit-transition: all .2s ease-in-out;
  transition: all .2s ease-in-out;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;


  white-space: nowrap;
  width: auto;
`;

  console.log(convertToObject(string));
};

const palgramWrap = (str) => {
  let word = `S   
  um`;
  console.log(word.replace("a", "").replace(/\s+/g, "").toLowerCase().length);

  function isPangram(str) {
    const formatedString = str.replace(/\s+/g, "").toLowerCase();
    let pangram = "abcdefghijklmnopqrstuvwxyz";

    for (let i = 0; i < formatedString.length; i++) {
      pangram = pangram.replace(formatedString[i], "");
    }

    return pangram;
  }

  console.log(isPangram(str));
};

const sorterByWrap = () => {
  const carolus = {
    name: "Carolus Haverbeke",
    sex: "m",
    born: 1832,
    died: 1905,
  };
  const emma = { name: "Emma de Milliano", sex: "f", born: 1876, died: 1956 };
  const maria = { name: "Maria de Rycke", sex: "f", born: 1683, died: 1724 };
  const carel = { name: "Carel Haverbeke", sex: "m", born: 1796, died: 1837 };
  const people = [carolus, emma, maria, carel];

  function createSorterBy(field) {
    return (person1, person2) => {
      return person1[field] > person2[field] ? 1 : -1;
    };
  }

  console.log(
    people.sort(createSorterBy("name")),
    people.sort(createSorterBy("born")),
  );

  people.sort(createSorterBy("name")); // [carel, carolus, emma, maria]
  people.sort(createSorterBy("born")); // [maria, carel, carolus, emma]
};

const scopeAndLexicalEnvironment = () => {
  let a = 1; // Global scope

  if (true) {
    // #LE_2 = { b: 2 }
    let b = 2; // Block scope

    if (true) {
      // #LE_2 = { c: 3 }
      let c = 3; // Block scope of nested block

      console.log(a);
      console.log(b);
      console.log(c);
    }
  }

  console.log(window.Math);
};

const closureWrap = () => {
  let x = 1;
  let increment;
  let print;

  if (true) {
    let x = 10;

    increment = function () {
      x++;
    };

    print = function () {
      console.log(x);
    };
  }

  if (true) {
    let x = 100;

    print();
  }

  x = 999;

  increment();
  increment();
  increment();
  increment();

  print();
};

const constructRectangle = () => {
  function constructRectangle(area) {
    const divisors = [];

    for (let i = 1; i <= area; i++) {
      if (area % i === 0) {
        divisors.push(i);
      }
    }

    const isOdd = divisors.length % 2 !== 0;
    const mid = Math.floor(divisors.length / 2);

    return isOdd
      ? [divisors[mid], divisors[mid]]
      : [divisors[mid], divisors[mid - 1]];
  }
};

const conspekt1311 = () => {
  function greet(name) {
    return "Hi " + name;
  }

  const hi = greet("Pavlo");

  let a;

  if (true) {
    let x = 0;
    a = function () {
      x++;
      console.log(x);
    };
  }

  function makeCounter() {
    return a();
  }

  makeCounter();
  makeCounter();
  makeCounter();
  makeCounter();

  console.log(greet("Polina"));

  class Counter {
    #count = 0;
    next() {
      this.#count++;
      return this.#count;
    }
  }

  const c = new Counter();
  const b = new Counter();
  c.next();
  c.next();
  c.next(); // 3
  b.next();
};

const functionInALoop = () => {
  const team = [];
  let firstFreeNumber = 0; // 1 2 3

  while (team.length < 3) {
    // LE_0 { currentNumber : 0 }
    // LE_1 { currentNumber : 1 }
    // LE_2 { currentNumber : 2 }

    let currentNumber = firstFreeNumber;

    const player = function () {
      console.log(currentNumber);
    };
    player();
    firstFreeNumber++;

    team.push(player);
  }

  // team[0]();
  // team[1]();
  // team[2]();
};

const functionReturningFunction = () => {
  function createRecorder(name) {
    let words = [];

    const recorder = (...args) => {
      if (args.length === 0) {
        console.log(name, words.join(" "));
      } else {
        words.push(args[0]);
      }
    };

    recorder.clear = () => {
      words = [];
    };

    return recorder;
  }

  const myRecorder = createRecorder("Misha");
  const yourRecorder = createRecorder("Student");
  const itsRecorder = createRecorder('Mike');

  itsRecorder('Hey');
  itsRecorder('I\'m');
  itsRecorder('Mike')
  itsRecorder()

  myRecorder("Live");
  myRecorder("long");
  myRecorder("and");
  myRecorder.clear();
  myRecorder("prosper!");

  yourRecorder("Hi,");
  yourRecorder("I");
  yourRecorder("am");
  yourRecorder("a");
  yourRecorder("student");

  myRecorder();
  yourRecorder();
};

const funcWithLotParents = () => {
  function sum() {

  }

  const f = sum(3);
  const result = f(5);
}

funcWithLotParents();