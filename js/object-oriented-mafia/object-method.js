                                        // Object Oriented Mafia
                    // JavaScript Object Method Assignments
// 1.
console.log('1. String Converter');
const strConverter = "jAvAsCrIpT lEaRnInG";

const converter = {
    res: '',
    toUpperCase: function(strConverter) {
        this.res = '';
        if (!strConverter || typeof strConverter !== 'string' || Number(strConverter)) {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < strConverter.length; i++) {
                let code = strConverter.charCodeAt(i);
                if (code >= 97 && code <= 122) {
                    this.res += String.fromCharCode(code - 32);
                } else {
                    this.res += strConverter[i];
                }
            }
            console.log('toUpperCase: ' + this.res.padStart(22, ' '));
        }
    },
    toLowerCase: function(strConverter) {
        this.res = '';
        if (!strConverter || typeof strConverter !== 'string' || Number(strConverter)) {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < strConverter.length; i++) {
                let code = strConverter.charCodeAt(i);
                if (code >= 65 && code <= 90) {
                    this.res += String.fromCharCode(code + 32);
                } else {
                    this.res += strConverter[i];
                }
            }
            console.log('toLowerCase: ' + this.res.padStart(22, ' '));
        }
    },
    toCapitalize: function(strConverter) {
        this.res = '';
        if (!strConverter || typeof strConverter !== 'string' || Number(strConverter)) {
            console.log('error: no valid string characters found');
        } else {
            let words = strConverter.split(' ');
            for (let i = 0; i < words.length; i++) {
                let word = words[i];
                let firstChar = word.charCodeAt(0);
                if (firstChar >= 97 && firstChar <= 122) {
                    this.res += String.fromCharCode(firstChar - 32);
                }
                for (let i = 1; i < word.length; i++) {
                    let code = word.charCodeAt(i);
                    if (code >= 97 && code <= 122) {
                       this.res += word[i];
                    } else if (code >= 65 && code <= 90) {
                        this.res += String.fromCharCode(code + 32);
                    } else {
                        this.res += word[i];
                    }
                }
                if (i < words.length) {
                    this.res += ' ';
                }
            }
            console.log('toCapitalize: ' + this.res.padStart(22, ' '));
        }
    },
    toggleCase: function(strConverter) {
        this.res = '';
        if (!strConverter || typeof strConverter !== 'string' || Number(strConverter)) {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < strConverter.length; i++) {
                let code = strConverter.charCodeAt(i);
                if (code >= 97 && code <= 122) {
                    this.res += String.fromCharCode(code - 32);
                } else if (code >= 65 && code <= 90) {
                    this.res += String.fromCharCode(code + 32);
                } else {
                    this.res += strConverter[i];
                }
            }
            console.log('toggleCase: ' + this.res.padStart(22+1, ' '));
        }
    }
}

converter.toUpperCase(strConverter);
converter.toLowerCase(strConverter);
converter.toCapitalize(strConverter);
converter.toggleCase(strConverter);

// 2.
console.log('\n2. Array Manager');
const data = [true, 56, 56, "789", 0, -3444, "$", null, 76, false, "67.75", 2];
const realNumbers = [];

const arrayManager = {
    numberRes: null,
    findMax: function(data) {
        if (!data || !Array.isArray(data)) {
            console.log('error: no valid array found');
        } else {
            this.numberRes = null;
            const realNumbers = [];
            for (let values of data) {
                if (typeof values === 'number' || typeof values === 'string' && !isNaN(Number(values)) && values !== '') {
                    realNumbers.push(Number(values));
                }
            }
            
            for (let i = 0; i < realNumbers.length; i++) {
                let number = realNumbers[i];
                if (number > this.numberRes) {
                    this.numberRes = number;
                }
            }
            console.log('findMax: ' + this.numberRes.toString().padStart(10, ' '));
        }
    },
    findMin: function(data) {
        this.numberRes = null;
        if (!data || !Array.isArray(data)) {
            console.log('error: no valid array found');
        } else {
            const realNumbers = [];
            for (let values of data) {
                if (typeof values === 'number' || typeof values === 'string' && !isNaN(Number(values)) && values !== '') {
                    realNumbers.push(Number(values));
                }
            }
            
            for (let i = 0; i < realNumbers.length; i++) {
                let number = realNumbers[i];
                if (number < this.numberRes) {
                    this.numberRes = number;
                }
            }
            console.log('findMin: ' + this.numberRes.toString().padStart(10, ' '));
        }
    },
    total: function(data) {
        this.numberRes = null;
        if (!data || !Array.isArray(data)) {
            console.log('error: no valid array found');
        } else {
            const realNumbers = [];
            for (let values of data) {
                if (typeof values === 'number' || typeof values === 'string' && !isNaN(Number(values)) && values !== '') {
                    realNumbers.push(Number(values));
                }
            }
            
            for (let i = 0; i < realNumbers.length; i++) {
                let number = realNumbers[i];
                this.numberRes += number;
            }
            console.log('total: ' + this.numberRes.toFixed(2).toString().padStart(10+2, ' '));
        }
    },
    average: function(data) {
        this.numberRes = null;
        if (!data || !Array.isArray(data)) {
            console.log('error: no valid array found');
        } else {
            const realNumbers = [];
            for (let values of data) {
                if (typeof values === 'number' || typeof values === 'string' && !isNaN(Number(values)) && values !== '') {
                    realNumbers.push(Number(values));
                }
            }
            
            for (let i = 0; i < realNumbers.length; i++) {
                let number = realNumbers[i];
                this.numberRes += number;
            }
            this.numberRes = this.numberRes/realNumbers.length;
            console.log('average: ' + this.numberRes.toFixed(2).toString().padStart(10, ' '));
        }
    }
}

arrayManager.findMax(data);
arrayManager.findMin(data);
arrayManager.total(data);
arrayManager.average(data);

// 3.
console.log('\n3. Username Formatter');
const fullName = " Alex Johnson ";

const usernameManager = {
    userRes: '',
    characterCount: 0,
    removeSpaces: function(fullName) {
        if (!fullName || typeof fullName !== 'string' || Number(fullName)) {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < fullName.length; i++) {
                let char = fullName[i];
                if (char !== ' ') {
                    this.userRes += char;
                }
            }
            console.log('removeSpaces: ' + this.userRes);
        }
    },
    countCharacters: function(fullName) {
        this.userRes = '';
        this.characterCount = 0;
        if (!fullName || typeof fullName !== 'string' || Number(fullName)) {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < fullName.length; i++) {
                this.characterCount++;
            }
            console.log('countCharacters: ' + this.characterCount);
        }
    },
    createUsername: function(fullName) {
        this.userRes = '';
        if (!fullName || typeof fullName !== 'string' || Number(fullName)) {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < fullName.length; i++) {
                let code = fullName.charCodeAt(i);
                if (code >= 65 && code <= 90) {
                    this.userRes += String.fromCharCode(code + 32);
                } else if (fullName[i] !== ' ') {
                    this.userRes += fullName[i];
                }
            }
            console.log('createUsername: ' + this.userRes + this.userRes.length);
        }
    }
}

usernameManager.removeSpaces(fullName);
usernameManager.countCharacters(fullName);
usernameManager.createUsername(fullName);

// 4.
console.log('\n4. Number Analyzer');
const number = 12321;

const numberManager = {
    numberRes: '',
    reverse: '',
    isPrime: function(number) {
        if (!number || typeof number !== 'number') {
            console.log('error: no valid number characters found');
        } else {
            if (number <= 1) {
                this.numberRes = 'false'; 
            } else {
                this.numberRes = 'true';
                for (let i = 2; i <= Math.sqrt(number); i++) {
                    if (number % i === 0){
                        this.numberRes = 'false';
                        break;
                    }
                }
            }
            console.log('isPrime: ' + this.numberRes);
        }
    },
    isPalindrome: function(number) {
        this.numberRes = '';
        this.reverse = '';
        if (!number || typeof number !== 'number') {
            console.log('error: no valid number characters found');
        } else {
            let str = String(number);
            for (let i = str.length-1; i >= 0; i--) {
                this.reverse += str[i];
            }
            
            if (str === this.reverse) {
                this.numberRes = 'true';
            } else{
                this.numberRes = 'false';
            }
            console.log('isPalindrome: ' + this.numberRes);
        }
    },
    reverseNumber: function(number) {
        this.numberRes = '';
        if (!number || typeof number !== 'number') {
            console.log('error: no valid number characters found');
        } else {
            let str = String(number);
            for (let i = str.length-1; i >= 0; i--) {
                this.numberRes += str[i];
            }
            console.log('reverseNumber: ' + this.numberRes);
        }
    },
    countDigits: function(number) {
        this.numberRes = 0;
        if (!number || typeof number !== 'number') {
            console.log('error: no valid number characters found');
        } else {
            let str = String(number);
            for (let i = 0; i < str.length; i++) {
                this.numberRes++;
            }
            console.log('countDigits: ' + this.numberRes);
        }
    }
}

numberManager.isPrime(number);
numberManager.isPalindrome(number);
numberManager.reverseNumber(number);
numberManager.countDigits(number);

// 5.
console.log('\n5. Password Validator');
const password = "CodeMaster@123";

const passwordManager = {
    passRes: '',
    hasUpper: '',
    hasLower: '',
    hasNum: '',
    hasSpecial: '',
    hasUpperCase: function(password) {
        this.passRes = 'false';
        if (!password || typeof password !== 'string') {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < password.length; i++) {
                let code = password.charCodeAt(i);
                if (code >= 65 && code <= 90) {
                    this.passRes = 'true';
                    break;
                }
            }
            console.log('hasUpperCase: ' + this.passRes);
        }
    },
    hasLowerCase: function(password) {
        this.passRes = 'false';
        if (!password || typeof password !== 'string') {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < password.length; i++) {
                let code = password.charCodeAt(i);
                if (code >= 97 && code <= 122) {
                    this.passRes = 'true';
                    break;
                }
            }
            console.log('hasLowerCase: ' + this.passRes);
        }
    },
    hasNumber: function(password) {
        this.passRes = '';
        if (!password || typeof password !== 'string') {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < password.length; i++) {
                let code = password.charCodeAt(i);
                if (code >= 48 && code <= 57) {
                    this.passRes = 'true';
                    break;
                }
            }
            console.log('hasNumber: ' + this.passRes);
        }
    },
    isStrongPassword: function(password) {
        this.passRes = '';
        if (!password || typeof password !== 'string') {
            console.log('error: no valid string characters found');
        } else {
            for (let i = 0; i < password.length; i++) {
                let code = password.charCodeAt(i);
                if (code >= 65 && code <= 90) {
                    this.hasUpper = 'true';
                } else if (code >= 97 && code <= 122) {
                    this.hasLower = 'true';
                } else if (code >= 48 && code <= 57) {
                    this.hasNum = 'true';
                } else if (code >= 33 && code <= 47 || code >= 58 && code <= 64 || code >= 91 && code <= 96 || code >= 123 && code <= 126) {
                    this.hasSpecial = 'true';
                }
            }
            if (password.length >= 8 && this.hasUpper && this.hasLower && this.hasNum && this.hasSpecial) {
                this.passRes = 'true';
            } else {
                this.passRes = 'false';
            }
            console.log('isStrongPassword: ' + this.passRes);
        }
    }
}

passwordManager.hasUpperCase(password);
passwordManager.hasLowerCase(password);
passwordManager.hasNumber(password);
passwordManager.isStrongPassword(password);