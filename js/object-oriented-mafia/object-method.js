                                        // Object Oriented Mafia
                    // JavaScript Object Method Assignments
// 1.
console.log('1. String Converter');
const strConverter = "jAvAsCrIpT lEaRnInG";

const converter = {
    res: '',
    toUpperCase: function(strConverter) {
        this.res = '';
        for (let i = 0; i < strConverter.length; i++) {
            let code = strConverter.charCodeAt(i);
            if (code >= 97 && code <= 122) {
                this.res += String.fromCharCode(code - 32);
            } else {
                this.res += strConverter[i];
            }
        }
        console.log(this.res);
    },
    toLowerCase: function(strConverter) {
        this.res = '';
        for (let i = 0; i < strConverter.length; i++) {
            let code = strConverter.charCodeAt(i);
            if (code >= 65 && code <= 90) {
                this.res += String.fromCharCode(code + 32);
            } else {
                this.res += strConverter[i];
            }
        }
        console.log(this.res);
    }
}

converter.toUpperCase(strConverter);
converter.toLowerCase(strConverter);