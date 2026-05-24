// Lunicode.js
// from lunicode.com
// on GitHub: https://github.com/combatwombat/Lunicode.js
// Copyright © 2012 Robert Gerlach - robsite.net
function Lunicode() {
  this.tools = {
  
    // Flip/rotate Text by 180°
    
    flip: {
      init: function() {
                
        // invert the map
        for (i in this.map) {
          this.map[this.map[i]] = i;
        }
        
      },
      
      encode: function(text) {
        var ret = [],
            ch;
        
        for (var i = 0, len = text.length; i < len; i++) {
          ch = text.charAt(i);
          
          // combining diacritical marks: combine with previous character for ä,ö,ü,...
          if (i > 0 && (ch == '\u0324' ||
                        ch == '\u0317' ||
                        ch == '\u0316' ||
                        ch == '\u032e')) {
            ch = this.map[text.charAt(i-1) + ch];
            ret.pop();             
                          
          } else {
            ch = this.map[ch];
            if (typeof(ch) == "undefined") {
              ch = text.charAt(i);
            }
          }
          
          ret.push(ch); 
          


        }    

        return ret.reverse().join("");
      },
      
      // same as encode(), for now...
      decode: function(text) {
        var ret = [],
            ch;
        
        for (var i = 0, len = text.length; i < len; i++) {
          ch = text.charAt(i);
          
          // combining diacritical marks: combine with previous character for ä,ö,ü,...
          if (i > 0 && (ch == '\u0324' ||
                        ch == '\u0317' ||
                        ch == '\u0316' ||
                        ch == '\u032e')) {
            ch = this.map[text.charAt(i-1) + ch];
            ret.pop();
            
          } else {
            ch = this.map[ch];
            if (typeof(ch) == "undefined") {
              ch = text.charAt(i);
            }
          }          

          ret.push(ch);          
        }
        return ret.reverse().join("");
      },
      
      map: {
          // Thanks to
          // - David Faden: http://www.revfad.com/flip.html
          // - http://en.wikipedia.org/wiki/Transformation_of_text
          'a' : '\u0250',
          'b' : 'q',      
          'c' : '\u0254', 
          'd' : 'p',      
          'e' : '\u01DD', 
          'f' : '\u025F', 
          'g' : '\u0253', 
          'h' : '\u0265', 
          'i' : '\u0131', 
          'j' : '\u027E', 
          'k' : '\u029E',
          'l' : '\u006C',
          'm' : '\u026F',
          'n' : 'u',
          'r' : '\u0279',
          't' : '\u0287',
          'v' : '\u028C',
          'w' : '\u028D',
          'y' : '\u028E',
          'A' : '\u2200',
          'B' : 'ᙠ',
          'C' : '\u0186',
          'D' : 'ᗡ',
          'E' : '\u018e',
          'F' : '\u2132',
          'G' : '\u2141',
          'J' : '\u017f',
          'K' : '\u22CA',
          'L' : '\u02e5',
          'M' : 'W',
          'P' : '\u0500',
          'Q' : '\u038C',
          'R' : '\u1D1A',
          'T' : '\u22a5',
          'U' : '\u2229',
          'V' : '\u039B',
          'Y' : '\u2144',
          '1' : '\u21c2',
          '2' : '\u1105',
          '3' : '\u0190',
          '4' : '\u3123',
          '5' : '\u078e',
          '6' : '9',
          '7' : '\u3125',
          '&' : '\u214b',
          '.' : '\u02D9',
          '"' : '\u201e',
          ';' : '\u061b',
          '[' : ']',
          '(' : ')',
          '{' : '}',
          '?' : '\u00BF', 
          '!' : '\u00A1',
          "\'" : ',',
          '<' : '>',
          '\u203E' : '_',
          '\u00AF' : '_',
          '\u203F' : '\u2040',
          '\u2045' : '\u2046',
          '\u2234' : '\u2235',
          '\r' : '\n',
          'ß' : 'ᙠ',
          
          '\u0308':  '\u0324',
          'ä' : 'ɐ'+'\u0324',
          'ö' : 'o'+'\u0324',
          'ü' : 'n'+'\u0324',
          'Ä' : '\u2200'+'\u0324',
          'Ö' : 'O'+'\u0324',
          'Ü' : '\u2229'+'\u0324',
          
          '´' : ' \u0317',
          'é' : '\u01DD' + '\u0317',
          'á' : '\u0250' + '\u0317',
          'ó' : 'o' + '\u0317',
          'ú' : 'n' + '\u0317',
          'É' : '\u018e' + '\u0317',
          'Á' : '\u2200' + '\u0317',
          'Ó' : 'O' + '\u0317',
          'Ú' : '\u2229' + '\u0317',
          
          '`' : ' \u0316',
          'è' : '\u01DD' + '\u0316',
          'à' : '\u0250' + '\u0316',
          'ò' : 'o' + '\u0316',
          'ù' : 'n' + '\u0316',
          'È' : '\u018e' + '\u0316',
          'À' : '\u2200' + '\u0316',
          'Ò' : 'O' + '\u0316',
          'Ù' : '\u2229' + '\u0316',
          
          '^' : ' \u032E',
          'ê' : '\u01DD' + '\u032e',
          'â' : '\u0250' + '\u032e',
          'ô' : 'o' + '\u032e',
          'û' : 'n' + '\u032e',
          'Ê' : '\u018e' + '\u032e',
          'Â' : '\u2200' + '\u032e',
          'Ô' : 'O' + '\u032e',
          'Û' : '\u2229' + '\u032e'
          // TODO: flip more letters with stuff around them. See http://en.wikipedia.org/wiki/Combining_character
          
      }
    },
    
       
    
    
    // Mirror text (flip horizontally)
    mirror: {
      init: function() {
                
        // invert the map
        for (i in this.map) {
          this.map[this.map[i]] = i;
        }
        
      },
      
      encode: function(text) {
        var ret = [],
            ch,
            newLines = [];
        
        for (var i = 0, len = text.length; i < len; i++) {
          ch = text.charAt(i);
          
          // combining diacritical marks: combine with previous character for ä,ö,ü,...
          if (i > 0 && (ch == '\u0308' ||
                        ch == '\u0300' ||
                        ch == '\u0301' ||
                        ch == '\u0302')) {
            ch = this.map[text.charAt(i-1) + ch];
            ret.pop();
          } else {
            ch = this.map[ch];
            if (typeof(ch) == "undefined") {
              ch = text.charAt(i);
            }
          }
          
          
          if (ch == '\n') {
            newLines.push(ret.reverse().join(""));
            ret = [];
          } else {
            ret.push(ch);
          }
          
  
        }    
        newLines.push(ret.reverse().join(""));
        return newLines.join("\n");
      },
      
      decode: function(text) {
        var ret = [],
            ch,
            newLines = [];
        
        for (var i = 0, len = text.length; i < len; i++) {
          ch = text.charAt(i);
          
          // combining diacritical marks: combine with previous character for ä,ö,ü,...
          if (i > 0 && (ch == '\u0308' ||
                        ch == '\u0300' ||
                        ch == '\u0301' ||
                        ch == '\u0302')) {
            ch = this.map[text.charAt(i-1) + ch];
            ret.pop();
          } else {
            ch = this.map[ch];
            if (typeof(ch) == "undefined") {
              ch = text.charAt(i);
            }
          }          
          
          if (ch == '\n') {
            newLines.push(ret.reverse().join(""));
            ret = [];
          } else {
            ret.push(ch);
          }
        }
        
        newLines.push(ret.reverse().join(""));
        return newLines.join("\n");
      },
      
      // Thanks to http://www.macchiato.com/unicode/mirrored-ascii
      map: {         
          'a' : 'ɒ',
          'b' : 'd',      
          'c' : 'ɔ',       
          'e' : 'ɘ', 
          'f' : 'Ꮈ', 
          'g' : 'ǫ', 
          'h' : 'ʜ',  
          'j' : 'ꞁ', 
          'k' : 'ʞ',
          'l' : '|',
          'n' : 'ᴎ',
          'p' : 'q',
          'r' : 'ɿ',
          's' : 'ꙅ',
          't' : 'ƚ',
          'y' : 'ʏ',
          'z' : 'ƹ',
          'B' : 'ᙠ',
          'C' : 'Ɔ',
          'D' : 'ᗡ',
          'E' : 'Ǝ',
          'F' : 'ꟻ',
          'G' : 'Ꭾ',
          'J' : 'Ⴑ',
          'K' : '⋊',
          'L' : '⅃',
          'N' : 'Ͷ',
          'P' : 'ꟼ',
          'Q' : 'Ọ',
          'R' : 'Я',
          'S' : 'Ꙅ',
          'Z' : 'Ƹ',
          '1' : '',
          '2' : '',
          '3' : '',
          '4' : '',
          '5' : '',
          '6' : '',
          '7' : '',
          '&' : '',
          ';' : '',
          '[' : ']',
          '(' : ')',
          '{' : '}',
          '?' : '⸮', 
          '<' : '>',
          
          'ä' : 'ɒ'+'\u0308',
          'ß' : 'ᙠ',
          
          '´' : '`',
          'é' : 'ɘ' + '\u0300',
          'á' : 'ɒ' + '\u0300',
          'ó' : 'ò',
          'ú' : 'ù',
          'É' : 'Ǝ' + '\u0300',
          'Á' : 'À',
          'Ó' : 'Ò',
          'Ú' : 'Ù',
          
          '`' : '´',
          'è' : 'ɘ' + '\u0301',
          'à' : 'ɒ' + '\u0301',
          'È' : 'Ǝ' + '\u0301',

          'ê' : 'ɘ' + '\u0302',
          'â' : 'ɒ' + '\u0302',
          'Ê' : 'Ǝ' + '\u0302',
          
          'Ø' : 'ᴓ',
          'ø' : 'ᴓ'
          
      }
    },
    
    // Thanks to Michael S. Kaplan: http://blogs.msdn.com/b/michkap/archive/2006/02/17/533929.aspx
    // Creepify.
    creepify: {
      init: function() {
        
        // Sort diacritics in top, bottom or middle

        for (var i = 768; i <= 789; i++) {
          this.diacriticsTop.push(String.fromCharCode(i));
        }
        
        for (var i = 790; i <= 819; i++) {
          if (i != 794 && i != 795) {
            this.diacriticsBottom.push(String.fromCharCode(i));
          }
        }
        this.diacriticsTop.push(String.fromCharCode(794));
        this.diacriticsTop.push(String.fromCharCode(795));
        
        for (var i = 820; i <= 824; i++) {
          this.diacriticsMiddle.push(String.fromCharCode(i));
        }
        
        for (var i = 825; i <= 828; i++) {
          this.diacriticsBottom.push(String.fromCharCode(i));
        }
        
        for (var i = 829; i <= 836; i++) {
          this.diacriticsTop.push(String.fromCharCode(i));
        }
        this.diacriticsTop.push(String.fromCharCode(836));
        this.diacriticsBottom.push(String.fromCharCode(837));
        this.diacriticsTop.push(String.fromCharCode(838));
        this.diacriticsBottom.push(String.fromCharCode(839));
        this.diacriticsBottom.push(String.fromCharCode(840));
        this.diacriticsBottom.push(String.fromCharCode(841));
        this.diacriticsTop.push(String.fromCharCode(842));
        this.diacriticsTop.push(String.fromCharCode(843));
        this.diacriticsTop.push(String.fromCharCode(844));
        this.diacriticsBottom.push(String.fromCharCode(845));
        this.diacriticsBottom.push(String.fromCharCode(846));
        // 847 (U+034F) is invisible http://en.wikipedia.org/wiki/Combining_grapheme_joiner
        this.diacriticsTop.push(String.fromCharCode(848));
        this.diacriticsTop.push(String.fromCharCode(849));
        this.diacriticsTop.push(String.fromCharCode(850));
        this.diacriticsBottom.push(String.fromCharCode(851));
        this.diacriticsBottom.push(String.fromCharCode(852));
        this.diacriticsBottom.push(String.fromCharCode(853));
        this.diacriticsBottom.push(String.fromCharCode(854));
        this.diacriticsTop.push(String.fromCharCode(855));
        this.diacriticsTop.push(String.fromCharCode(856));
        this.diacriticsBottom.push(String.fromCharCode(857));
        this.diacriticsBottom.push(String.fromCharCode(858));
        this.diacriticsTop.push(String.fromCharCode(859));
        this.diacriticsBottom.push(String.fromCharCode(860));
        this.diacriticsTop.push(String.fromCharCode(861));
        this.diacriticsTop.push(String.fromCharCode(861));
        this.diacriticsBottom.push(String.fromCharCode(863));
        this.diacriticsTop.push(String.fromCharCode(864));
        this.diacriticsTop.push(String.fromCharCode(865));
        

      },
      
      encode: function(text) {
        var newText = '',
            newChar;
        for (i in text) {
          newChar = text[i];
          
          // Middle
          // Put just one of the middle characters there, or it gets crowded
          if (this.options.middle) {
              newChar += this.diacriticsMiddle[Math.floor(Math.random()*this.diacriticsMiddle.length)]          
          }
          
          // Top    
          if (this.options.top) {
            
            // Put up to this.options.maxHeight random diacritics on top.
            // optionally fluctuate the number via the randomization value (0-100%)
            // randomization 100%: 0 to maxHeight
            //                30%: 70% of maxHeight to maxHeight
            //                 x%: 100-x% of maxHeight to maxHeight 
            var diacriticsTopLength = this.diacriticsTop.length - 1;
            for (var  count = 0,
                      len = this.options.maxHeight - Math.random()*((this.options.randomization/100)*this.options.maxHeight); count < len; count++) {
                        
              newChar += this.diacriticsTop[Math.floor(Math.random()*diacriticsTopLength)]          
                        
            }

          }      

          
          // Bottom    
          if (this.options.bottom) {
            
            var diacriticsBottomLength = this.diacriticsBottom.length - 1;
            for (var  count = 0,
                      len = this.options.maxHeight - Math.random()*((this.options.randomization/100)*this.options.maxHeight); count < len; count++) {
                        
              newChar += this.diacriticsBottom[Math.floor(Math.random()*diacriticsBottomLength)]          
                        
            }

          }
          
          
          newText += newChar;
        }
        return newText;
      },
      
      decode: function(text) {
        var newText = '',
            charCode;
            
        for (i in text) {
          charCode = text[i].charCodeAt(0);
          if (charCode < 768 || charCode > 865) {
            newText += text[i];
          }
        }
        return newText;
      },
      
      diacriticsTop: [],
      diacriticsMiddle: [],
      diacriticsBottom: [],
      
      options: {
        top: true,
        middle: true,
        bottom : true,
        maxHeight: 15,   // How many diacritic marks shall we put on top/bottom?
        randomization: 100 // 0-100%. maxHeight 100 and randomization 20%: the height goes from 80 to 100. randomization 70%, height goes from 30 to 100.
      }
    },
    
    
    // Circles around Letters. Uses special circle characters for some letters and combining characters for the rest
    // Thanks to
    // - Alan Wood: http://www.alanwood.net/unicode/enclosed_alphanumerics.html
    bubbles: {
      init: function() {
        
        
        
        // Numbers
        for (var i = 49; i <= 57; i++) {
          this.map[String.fromCharCode(i)] = String.fromCharCode(i+9263);
        }
        this.map['0'] = '\u24ea';
        
        // Capital letters
        for (var i = 65; i <= 90; i++) {
          this.map[String.fromCharCode(i)] = String.fromCharCode(i+9333);
        }
        
        // Lower letters
        for (var i = 97; i <= 122; i++) {
          this.map[String.fromCharCode(i)] = String.fromCharCode(i+9327);
        }
                
        // invert the map
        for (i in this.map) {
          this.mapInverse[this.map[i]] = i;
        }
        
      },
      
      encode: function(text) {
        var ret = "",
            ch,
            first = true;
            
        for (i in text) {
          ch = this.map[text[i]];

          // No dedicated circled character available? Use a Combining Diacritical Mark surrounded
          // with non-breaking spaces, so it doesn't overlap
          if ((typeof(ch) == "undefined")) {
            if (text[i].charCodeAt(0) >= 33) {
              ch = text[i] + String.fromCharCode(8413);
              if (!first) {
                ch = String.fromCharCode(8239) + String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(8239) + ch;
              }
            } else {
              ch = text[i];
            }
          }
          ret += ch;
          first = (ch == '\n');
        }
        return ret;
      },
      
      decode: function(text) {
        var ret = "",
            ch,
            newRet = '';
            
        for (i in text) {
          ch = this.mapInverse[text[i]];
          ret += ((typeof(ch) == "undefined") ? text[i] : ch);
        }
        
        for (i in ret) {
          ch = ret[i].charCodeAt(0);
          if (ch != 160 && ch != 8239 && ch != 8413) {
            newRet += ret[i];
          }
        }
        
        return newRet;
      },
      
      map: {},
      mapInverse: {}
    },
    
    
    
    // Puts a Square Combining Character after a letter, thus ensquaring it, squarily.
    squares: {
      init: function() {},
      
      encode: function(text) {
        var ret = "",
            ch,
            first = true;
            
        for (i in text) {
          if (text[i].charCodeAt(0) >= 33) {
            ch = text[i] + String.fromCharCode(8414);
            if (!first) {
              ch = String.fromCharCode(8239) + String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(8239) + ch;
            }
          } else {
            ch = text[i];
          }
          
          ret += ch;
          first = (ch == '\n');
        }
        return ret;
      },
      
      decode: function(text) {
        var ret = "",
            ch;
            
        for (i in text) {
          ch = text[i].charCodeAt(0);
          if (ch != 160 && ch != 8239 && ch != 8414) {
            ret += text[i];
          }
        }
        
        return ret;
      }
    },
    
    
    // Same as squares, just round.
    roundsquares: {
      init: function() {},
      
      encode: function(text) {
        var ret = "",
            ch,
            first = true;
            
        for (i in text) {
          if (text[i].charCodeAt(0) >= 33) {
            ch = text[i] + String.fromCharCode(8419);
            if (!first) {
              ch = String.fromCharCode(160) + String.fromCharCode(160) + String.fromCharCode(160) + ch;
            }
          } else {
            ch = text[i];
          }
          
          ret += ch;
          first = (ch == '\n');
        }
        return ret;
      },
      
      decode: function(text) {
        var ret = "",
            ch;
            
        for (i in text) {
          ch = text[i].charCodeAt(0);
          if (ch != 160 && ch != 8239 && ch != 8419) {
            ret += text[i];
          }
        }
        
        return ret;
      }
    },
    
    
    // Weird looking alternatives to most characters
    bent: {
      init: function() {

        // invert the map
        for (i in this.map) {
          this.map[this.map[i]] = i;
        }

      },

      encode: function(text) {
        var ret = '',
            ch;

        for (var i = 0, len = text.length; i < len; i++) {
          ch = this.map[text.charAt(i)];
          if (typeof(ch) == "undefined") {
            ch = text.charAt(i);
          }
          ret +=  ch;

        }    

        return ret;
      },

      decode: function(text) {
        var ret = '',
            ch;

        for (var i = 0, len = text.length; i < len; i++) {
          ch = this.map[text.charAt(i)];
          if (typeof(ch) == "undefined") {
              ch = text.charAt(i);
          }
          ret += ch;          
        }
        return ret;
      },

      // Thanks to Eddie Ringle for most lowercase letters: http://funicode.com
      map: {        
          'a' : 'ą',
          'b' : 'ҍ',      
          'c' : 'ç',  
          'd' : 'ժ',     
          'e' : 'ҽ', 
          'f' : 'ƒ', 
          'g' : 'ց', 
          'h' : 'հ', 
          'i' : 'ì',           
          'j' : 'ʝ', 
          'k' : 'ҟ',
          'l' : 'Ӏ',
          'm' : 'ʍ',
          'n' : 'ղ',
          'o' : 'օ',
          'p' : 'ք',
          'q' : 'զ',
          'r' : 'ɾ',
          's' : 'ʂ',
          't' : 'է',
          'u' : 'մ',
          'v' : 'ѵ',
          'w' : 'ա',
          'x' : '×',
          'y' : 'վ',
          'z' : 'Հ',
          'A' : 'Ⱥ',
          'B' : 'β',
          'C' : '↻',
          'D' : 'Ꭰ',
          'E' : 'Ɛ',
          'F' : 'Ƒ',
          'G' : 'Ɠ',
          'H' : 'Ƕ',
          'I' : 'į',
          'J' : 'ل',
          'K' : 'Ҡ',
          'L' : 'Ꝉ',
          'M' : 'Ɱ',
          'N' : 'ហ',
          'O' : 'ට',
          'P' : 'φ',
          'Q' : 'Ҩ',
          'R' : 'འ',
          'S' : 'Ϛ',
          'T' : 'Ͳ',
          'U' : 'Ա',
          'V' : 'Ỽ',
          'W' : 'చ',
          'X' : 'ჯ',
          'Y' : 'Ӌ',
          'Z' : 'ɀ',
          '0' : '⊘',
          '1' : '��',
          '2' : 'ϩ',
          '3' : 'Ӡ',
          '4' : '५',
          '5' : 'Ƽ',
          '6' : 'Ϭ',
          '7' : '7',
          '8' : '��',
          '9' : '९',
          '&' : '⅋',
          '(' : '{',
          ')' : '}',
          '{' : '(',
          '}' : ')',
          
          'ä' : 'ą'+'\u0308',
          'ö' : 'օ'+'\u0308',
          'ü' : 'մ'+'\u0308',
          'Ä' : 'Ⱥ'  + '\u0308',
          'Ö' : 'ට'+'\u0308',
          'Ü' : 'Ա'+'\u0308',
          
          'é' : 'ҽ' + '\u0301',
          'á' : 'ą' + '\u0301',
          'ó' : 'օ' + '\u0301',
          'ú' : 'մ' + '\u0301',
          'É' : 'Ɛ' + '\u0301',
          'Á' : 'Ⱥ' +  '\u0301',
          'Ó' : 'ට' + '\u0301',
          'Ú' : 'Ա' + '\u0301',
          
          'è' : 'ҽ' + '\u0300',
          'à' : 'ą' + '\u0300',
          'ò' : 'օ' + '\u0300',
          'ù' : 'մ' + '\u0300',
          'È' : 'Ɛ' + '\u0300',
          'À' : 'Ⱥ'  +  '\u0300',
          'Ò' : 'ට' + '\u0300',
          'Ù' : 'Ա' + '\u0300',
          
          'ê' : 'ҽ' + '\u0302',
          'â' : 'ą' + '\u0302',
          'ô' : 'օ' + '\u0302',
          'û' : 'մ' + '\u0302',
          'Ê' : 'Ɛ' + '\u0302',
          'Â' : 'Ⱥ'  +  '\u0302',
          'Ô' : 'ට' + '\u0302',
          'Û' : 'Ա' + '\u0302'        
      }
    },
    
    
    // Tiny Capitals
    tiny: {
      init: function() {

        // invert the map
        for (i in this.map) {
          this.map[this.map[i]] = i;
        }

      },

      encode: function(text) {
        var ret = '',
            ch;
        text = text.toUpperCase();
        for (var i = 0, len = text.length; i < len; i++) {
          ch = this.map[text.charAt(i)];
          if (typeof(ch) == "undefined") {
            ch = text.charAt(i);
          }
          ret +=  ch;

        }    

        return ret;
      },

      decode: function(text) {
        var ret = '',
            ch;

        for (var i = 0, len = text.length; i < len; i++) {
          ch = this.map[text.charAt(i)];
          if (typeof(ch) == "undefined") {
              ch = text.charAt(i);
          }
          ret += ch;          
        }
        return ret;
      },

      // TODO: Find small lower case letters
      map: {        
          'A' : 'ᴀ',
          'B' : 'ʙ',
          'C' : 'ᴄ',
          'D' : 'ᴅ',
          'E' : 'ᴇ',
          'F' : 'ꜰ',
          'G' : 'ɢ',
          'H' : 'ʜ',
          'I' : 'ɪ',
          'J' : 'ᴊ',
          'K' : 'ᴋ',
          'L' : 'ʟ',
          'M' : 'ᴍ',
          'N' : 'ɴ',
          'O' : 'ᴏ',
          'P' : 'ᴘ',
          'Q' : 'Q',
          'R' : 'ʀ',
          'S' : 'ꜱ',
          'T' : 'ᴛ',
          'U' : 'ᴜ',
          'V' : 'ᴠ',
          'W' : 'ᴡ',
          'X' : 'x',
          'Y' : 'ʏ',
          'Z' : 'ᴢ'
      }
    }

   
    
    
  };
  
  

  ////// functions

  
  // init
  for (i in this.tools) {
    this.tools[i].init();
  }
  
  
  
  // Encode every character: U+00A0 -> &#x00a0; etc. 
  this.getHTML = function(text) {
    var html = '',
        ch,
        lastSpaceWasNonBreaking = true, // for alternating [non-braking] spaces
        highSurrogate = 0,
        codepoint = 0;        
        
    for (var i = 0, len = text.length; i < len; i++) {
      ch = text.charCodeAt(i);
      
      // line break: add <br>\n
      if (ch == 10 || ch == 13) {
        html += '<br>\n';
        lastSpaceWasNonBreaking = true;
        
      // space: add alternating space and non-breaking space (U+00A0). Otherwise
      // a series of normal spaces       would collapse to one in the browser  
      } else if (ch == 32) {
        if (lastSpaceWasNonBreaking) {
          html += ' ';
          lastSpaceWasNonBreaking = false;
        } else {
          html += '&nbsp;';
          lastSpaceWasNonBreaking = true;
        }        
      
      // Normal character: Decode. Special cases for higher numbers:
      // http://en.wikipedia.org/wiki/Mapping_of_Unicode_characters#Surrogates
      } else {
        
        
        // Character is high surrogate: Remember and continue
        if (ch >= 0xD800 && ch <= 0xDBFF) {
          highSurrogate = ch;
          codepoint = 0;
        
        // last character was high surrogate: Combine with low surrogate  
        } else if (highSurrogate > 0) {
          
          // If char is low surrogate:
          if (ch >= 0xDC00 && ch <= 0xDFFF) {
            codepoint = (highSurrogate-0xD800)*1024 + (ch-0xDC00) + 0x10000;
          }
          highSurrogate = 0;
        
        // no surrogates: Just take the character  
        } else {
          codepoint = ch;
        }

        if (codepoint != 0) {
          html += '&#x' + codepoint.toString(16) + ';';
          lastSpaceWasNonBreaking = true;
        }

      }
    }
    
    return html;
  }  
}
// Firebase is loaded as a module — expose to global scope for the rest of the script
import { initializeApp, deleteApp } from 'https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js';
import { getAuth, signInWithCustomToken, setPersistence } from 'https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js';
import { getDatabase, ref, set, get, onValue } from 'https://www.gstatic.com/firebasejs/10.10.0/firebase-database.js';
window.initializeApp = initializeApp;
window.getAuth = getAuth;
window.deleteApp = deleteApp;
window.getDatabase = getDatabase;
window.ref = ref;
window.set = set;
window.get = get;
window.onValue = onValue;
window.signInWithCustomToken = signInWithCustomToken;
window.setPersistence = setPersistence;

const urlcode = new URLSearchParams(window.location.search).get('code');
if (urlcode) document.querySelector('#gcode').value = urlcode;

// ── UI helpers ──────────────────────────────────────────────────────────────

function join() {
    var cin = document.getElementById('gcode');
    var name = document.getElementById('gname');
    joinGame(cin.value, name.value);
}
window.join = join;

function errorBar(msg) {
    var e = document.getElementById('error');
    e.innerText = msg;
    e.classList.add('show');
    clearTimeout(e._t);
    e._t = setTimeout(() => e.classList.remove('show'), 4000);
}

document.querySelector("#gcode").addEventListener("keydown", e => { if(e.keyCode==13) join(); });
document.querySelector("#gname").addEventListener("keydown", e => { if(e.keyCode==13) join(); });


// ── Constants ────────────────────────────────────────────────────────────────

const JOIN_URL = 'http://localhost:3000';
const hitler = "1#0#1#0#1$3#0#0#1#6#0#0$0";

var blooks = ["Chick","Chicken","Cow","Goat","Horse","Pig","Sheep","Duck","Alpaca","Dog","Cat","Rabbit","Goldfish","Hamster","Turtle","Kitten","Puppy","Bear","Moose","Fox","Raccoon","Squirrel","Owl","Hedgehog","Deer","Wolf","Beaver","Tiger","Orangutan","Cockatoo","Parrot","Anaconda","Jaguar","Macaw","Toucan","Panther","Capuchin","Gorilla","Hippo","Rhino","Giraffe","Snowy Owl","Polar Bear","Arctic Fox","Baby Penguin","Penguin","Arctic Hare","Seal","Walrus","Witch","Wizard","Elf","Fairy","Slime Monster","Jester","Dragon","Queen","Unicorn","King","Two of Spades","Eat Me","Drink Me","Alice","Queen of Hearts","Dormouse","White Rabbit","Cheshire Cat","Caterpillar","Mad Hatter","King of Hearts","Toast","Cereal","Yogurt","Breakfast Combo","Orange Juice","Milk","Waffle","Pancakes","French Toast","Pizza","Earth","Meteor","Stars","Alien","Planet","UFO","Spaceship","Astronaut","Lil Bot","Lovely Bot","Angry Bot","Happy Bot","Watson","Buddy Bot","Brainy Bot","Mega Bot","Old Boot","Jellyfish","Clownfish","Frog","Crab","Pufferfish","Blobfish","Octopus","Narwhal","Dolphin","Baby Shark","Megalodon","Panda","Sloth","Tenrec","Flamingo","Zebra","Elephant","Lemur","Peacock","Chameleon","Lion","Amber","Dino Egg","Dino Fossil","Stegosaurus","Velociraptor","Brontosaurus","Triceratops","Tyrannosaurus Rex","Ice Bat","Ice Bug","Ice Elemental","Rock Monster","Dink","Donk","Bush Monster","Yeti","Dingo","Echidna","Koala","Kookaburra","Platypus","Joey","Kangaroo","Crocodile","Sugar Glider","Deckhand","Buccaneer","Swashbuckler","Treasure Map","Seagull","Jolly Pirate","Pirate Ship","Kraken","Captain Blackbeard","Snow Globe","Holiday Gift","Hot Chocolate","Holiday Wreath","Stocking","Gingerbread Man","Gingerbread House","Reindeer","Snowman","Santa Claus","Pumpkin","Swamp Monster","Frankenstein","Vampire","Zombie","Mummy","Caramel Apple","Candy Corn","Werewolf","Ghost","Rainbow Jellyfish","Blizzard Clownfish","Lovely Frog","Lucky Frog","Spring Frog","Poison Dart Frog","Lucky Hamster","Chocolate Rabbit","Spring Rabbit","Lemon Crab","Pirate Pufferfish","Donut Blobfish","Crimson Octopus","Rainbow Narwhal","Frost Wreath","Tropical Globe","New York Snow Globe","London Snow Globe","Japan Snow Globe","Egypt Snow Globe","Paris Snow Globe","Red Sweater Snowman","Blue Sweater Snowman","Elf Sweater Snowman","Santa Claws","Cookies Combo","Chilly Flamingo","Snowy Bush Monster","Nutcracker Koala","Sandwich","Ice Slime","Frozen Fossil","Ice Crab","Rainbow Panda","White Peacock","Tiger Zebra","Teal Platypus","Red Astronaut","Orange Astronaut","Yellow Astronaut","Lime Astronaut","Green Astronaut","Cyan Astronaut","Blue Astronaut","Pink Astronaut","Purple Astronaut","Brown Astronaut","Black Astronaut","Lovely Planet","Lovely Peacock","Haunted Pumpkin","Pumpkin Cookie","Ghost Cookie","Red Gummy Bear","Blue Gummy Bear","Green Gummy Bear","Chick Chicken","Chicken Chick","Raccoon Bandit","Owl Sheriff","Vampire Frog","Pumpkin King","Leprechaun","Anaconda Wizard","Spooky Pumpkin","Spooky Mummy","Agent Owl","Master Elf","Party Pig","Wise Owl","Spooky Ghost","Phantom King","Tim the Alien","Rainbow Astronaut","Hamsta Claus","Light Blue","Black","Red","Purple","Pink","Orange","Lime","Green","Teal","Tan","Maroon","Gray","Mint","Salmon","Burgandy","Baby Blue","Dust","Brown","Dull Blue","Yellow","Blue",hitler];
var fblooks = ["Chick","Chicken","Cow","Goat","Horse","Pig","Sheep","Duck","Alpaca","Dog","Cat","Rabbit","Goldfish","Hamster","Turtle","Kitten","Puppy","Bear","Moose","Fox","Raccoon","Squirrel","Owl","Hedgehog","Deer","Wolf","Beaver","Tiger","Orangutan","Cockatoo","Parrot","Anaconda","Jaguar","Macaw","Toucan","Panther","Capuchin"];

var botinfo = {};
var canJoin = true;
var gameobject = {};
var oname;
var fvals = { Hack:"cr", Gold:"g", Candy:"g", Defense2:"d", Pirate:"d", Fish:"w", Brawl:"xp", Factory:"ca" };

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function coerceValue(val) {
	if (typeof val === "number") return val;
	if (typeof val === "string") {
		if (val.trim() === "") return val;
		const n = Number(val);
		if (Number.isFinite(n)) return n;
	}
	return val;
}

function firstPlaceSwitch(field) {
	var players = Object.values(gameobject?.c || {});
	var max = players.reduce((m, p) => Math.max(m, Number(p[field] ?? 0)), 0);
	setUserVal(field, max + 100);
}

// ── Cheats data ──────────────────────────────────────────────────────────────

var cheats = {
	Hack: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("cr"); } },
		{ type:"input",  name:"Set Crypto",        action:function(v){ setUserVal("cr",v); } },
		{ type:"input",  name:"Set Password",      action:function(v){ setUserVal("p",v); } },
		{ type:"select", name:"Steal Crypto",      computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:${window._modalAmt}`); } },
		{ type:"select", name:"Get Password",      computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ showInfoModal("Password", gameobject?.c?.[d]?.p ?? "(none)"); } },
		{ type:"adtext", name:"Ad Text (screen)",  action:function(txt){ setUserVal("cr", new Array(100).fill("1").join("")+new Array(500).fill(txt).join(" ")); } },
		{ type:"adtext", name:"Ad Text (blook)",   playerSelect:true, action:function(d,txt){ setUserVal("b","Parrot:"+new Array(500).fill(txt).join(" ")); setUserVal("tat",`${d}:100`); } },
		{ type:"input",  name:"Flood Alert",       action:function(v){ setUserVal("tat",`${botinfo.name}:${Date.now()}${new Array(1700).fill(v+" ").join("")}`); } },
		{ type:"button", name:"Crash Host",        action:function(a){ setUserVal("cr/t","t"); a.innerText="Crashing..."; } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("tat/t","t"):setUserVal("tat","t"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
		{ type:"button", name:"Green Screen",      action:function(a){ a.on=!a.on; if(a.on){var t="a".repeat(63);for(var i=0;i<300000;i++){t+=String.fromCharCode(3655);if(i%61===0)t+=" ";}t+="a".repeat(63);setUserVal("cr",t);}else{setUserVal("cr",0);}a.innerText=a.on?"Undo Green Screen":"Green Screen"; } },
		{ type:"button", name:"Crash Password",    action:function(a){ a.on=!a.on; a.on?setUserVal("p/toString","t"):setUserVal("p","DogLover3"); a.innerText=a.on?"Remove Crash PW":"Crash Password"; } },
		{ type:"button", name:"Freeze Password",   action:function(a){ a.on=!a.on; a.on?setUserVal("p",genCursed()):setUserVal("p","DogLover3"); a.innerText=a.on?"Remove Freeze PW":"Freeze Password"; } },
	],
	Gold: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("g"); } },
		{ type:"input",  name:"Set Gold",          action:function(v){ setUserVal("g",v); } },
		{ type:"select", name:"Steal Gold",        computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:${window._modalAmt}`); } },
		{ type:"select", name:"Set Player Gold",   computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:swap:${window._modalAmt}`); } },
		{ type:"adtext", name:"Ad Text",           playerSelect:true, action:function(d,txt){ setUserVal("b","Dog:"+new Array(500).fill(txt).join(" ")); setUserVal("tat",`${d}:100`); } },
		{ type:"input",  name:"Flood Alert",       action:function(v){ setUserVal("tat",`${botinfo.name}:${Date.now()}${new Array(1700).fill(v+" ").join("")}`); } },
		{ type:"button", name:"Crash Host",        action:function(a){ setUserVal("g/t","t"); a.innerText="Crashing..."; } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("tat/t","t"):setUserVal("tat","t"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Candy: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("g"); } },
		{ type:"input",  name:"Set Candy",         action:function(v){ setUserVal("g",v); } },
		{ type:"select", name:"Steal Candy",       computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:${window._modalAmt}`); } },
		{ type:"select", name:"Set Player Candy",  computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:swap:${window._modalAmt}`); } },
		{ type:"adtext", name:"Ad Text",           playerSelect:true, action:function(d,txt){ setUserVal("b","Dog:"+new Array(500).fill(txt).join(" ")); setUserVal("tat",`${d}:100`); } },
		{ type:"input",  name:"Flood Alert",       action:function(v){ setUserVal("tat",`${botinfo.name}:${Date.now()}${new Array(1700).fill(v+" ").join("")}`); } },
		{ type:"button", name:"Crash Host",        action:function(a){ setUserVal("g/t","t"); a.innerText="Crashing..."; } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("tat/t","t"):setUserVal("tat","t"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Pirate: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("d"); } },
		{ type:"input",  name:"Set Doubloons",     action:function(v){ setUserVal("d",v); } },
		{ type:"select", name:"Steal Doubloons",   computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:${window._modalAmt}`); } },
		{ type:"adtext", name:"Ad Text",           playerSelect:true, action:function(d,txt){ setUserVal("b","Parrot:"+new Array(500).fill(txt).join(" ")); setUserVal("tat",`${d}:100`); } },
		{ type:"input",  name:"Flood Alert",       action:function(v){ setUserVal("tat",`${botinfo.name}:${Date.now()}${new Array(1700).fill(v+" ").join("")}`); } },
		{ type:"button", name:"Crash Host",        action:function(a){ setUserVal("d/t","t"); a.innerText="Crashing..."; } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("tat/t","t"):setUserVal("tat","t"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Toy: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("t"); } },
		{ type:"input",  name:"Set Toys",          action:function(v){ setUserVal("t",v); } },
		{ type:"select", name:"Steal Toys",        computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:${window._modalAmt}`); } },
		{ type:"select", name:"Set Player Toys",   computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:swap:${window._modalAmt}`); } },
		{ type:"adtext", name:"Ad Text",           playerSelect:true, action:function(d,txt){ setUserVal("b","Dog:"+new Array(500).fill(txt).join(" ")); setUserVal("tat",`${d}:100`); } },
		{ type:"button", name:"Crash Host",        action:function(a){ setUserVal("t/t","t"); a.innerText="Crashing..."; } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("tat/t","t"):setUserVal("tat","t"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
		{ type:"cselect",name:"Distraction",       values:Object.entries({c:"Oh Canada",b:"Blizzard",f:"Fog Spell",d:"Dark & Dusk",w:"Howling Wind",g:"Gift Time!",t:"TREES",s:"Snow Plow",fr:"Use The Force"}).map(([v,n])=>({name:n,value:v})), action:function(v){ setUserVal("tat",v); } },
	],
	Cafe: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("ca"); } },
		{ type:"input",  name:"Set Cash",          action:function(v){ setUserVal("ca",v); } },
		{ type:"input",  name:"Set Upgrade",       action:function(v){ setUserVal("up",v); } },
		{ type:"attack", name:"Attack Player",     computed:function(){ return Object.keys(gameobject.c); }, action:function(d,atk){ setUserVal("tat",`${d}:${atk}`); } },
		{ type:"attack", name:"Spam Attack",       computed:function(){ return Object.keys(gameobject.c); }, spam:true, action:function(d,atk,n){ for(var i=0;i<n;i++) setUserVal("tat",`${d}:${atk}`); } },
		{ type:"input",  name:"Flood Alert",       action:function(v){ setUserVal("up",`a:${Date.now()}${new Array(1700).fill(v+" ").join("")}`); } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("tat/t","t"):setUserVal("tat","t"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Brawl: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("xp"); } },
		{ type:"input",  name:"Set XP",            action:function(v){ setUserVal("xp",v); } },
		{ type:"input",  name:"Set Upgrade",       action:function(v){ setUserVal("up",v); } },
		{ type:"input",  name:"Flood Alert",       action:function(v){ setUserVal("up",`__proto__:${Date.now()}${new Array(1700).fill(v+" ").join("")}`); } },
		{ type:"button", name:"Crash Host",        action:function(a){ setUserVal("xp/t","t"); a.innerText="Crashing..."; } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("up/t","t"):setUserVal("up","Dark Energy:2"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Factory: [
		{ type:"button",    name:"First Place",       action:function(){ firstPlaceSwitch("ca"); } },
		{ type:"input",     name:"Set Cash",          action:function(v){ setUserVal("ca",v); } },
		{ type:"button",    name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("ca/toString","t"):setUserVal("ca",0); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
		{ type:"staticsel", name:"Distraction",       values:["dp"], action:function(v){ setUserVal("tat",v); } },
	],
	Fish: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("w"); } },
		{ type:"input",  name:"Set Weight",        action:function(v){ setUserVal("w",v); } },
		{ type:"input",  name:"Set Fish",          action:function(v){ setUserVal("f",v); } },
		{ type:"input",  name:"Send Distraction",  action:function(v){ setUserVal("s",true); setUserVal("f",v); } },
		{ type:"button", name:"Activate Frenzy",   action:function(){ setUserVal("s",true); setUserVal("f","Frenzy"); } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("f/t","t"):setUserVal("f","Old Boot"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Dino: [
		{ type:"input",     name:"Set Fossils",       action:function(v){ setUserVal("f",v); } },
		{ type:"select",    name:"Flag Cheater",      computed:function(){ return Object.keys(gameobject.c); }, action:function(d){ setUserVal("tat",`${d}:true`); } },
		{ type:"staticsel", name:"Set Cheating",      values:["true","false"], action:function(v){ setUserVal("ic",v); } },
		{ type:"button",    name:"Crash Host",        action:function(a){ setUserVal("f/t","t"); a.innerText="Crashing..."; } },
		{ type:"button",    name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("tat/t","t"):setUserVal("tat","t"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Defense2: [
		{ type:"input",  name:"Set Damage",        action:function(v){ setUserVal("d",v); } },
		{ type:"input",  name:"Set Round",         action:function(v){ setUserVal("r",v); } },
		{ type:"input",  name:"Flood Alert",       action:function(v){ setUserVal("r",`${Date.now()}${new Array(1700).fill(v+" ").join("")}`); } },
		{ type:"button", name:"Crash Host",        action:function(a){ setUserVal("d/t","t"); a.innerText="Crashing..."; } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("r/toString","t"):setUserVal("r",1); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Defense: [
		{ type:"input",  name:"Set Damage",        action:function(v){ setUserVal("d",v); } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("d/toString","t"):setUserVal("d",0); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	Racing: [
		{ type:"input",  name:"Set Questions Left",   action:function(v){ setUserVal("pr",gameobject.s.a-parseInt(v)); } },
		{ type:"attack", name:"Attack Player",        computed:function(){ return Object.keys(gameobject.c); }, action:function(d,atk){ setUserVal("tat",`${d}:${atk}`); } },
		{ type:"attack", name:"Spam Attack",          computed:function(){ return Object.keys(gameobject.c); }, spam:true, action:function(d,atk,n){ for(var i=0;i<n;i++) setUserVal("tat",`${d}:${atk}`); } },
		{ type:"button", name:"Freeze Board+Attacks", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("pr/toString","t"):setUserVal("pr",0); a.innerText=a.frozen?"Unfreeze Board":"Freeze Board+Attacks"; } },
	],
	Classic: [
		{ type:"button", name:"Freeze Question", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("a/toString","t"):setUserVal("a",1); a.innerText=a.frozen?"Unfreeze Question":"Freeze Question"; } },
	],
	Royale: [
		{ type:"button", name:"Crash Answer", action:function(a){ a.frozen=!a.frozen; a.frozen?setVal(`${botinfo.gid}/a/${botinfo.name}/a/toString`,"t"):setVal(`${botinfo.gid}/a/${botinfo.name}/a/toString`,2); a.innerText=a.frozen?"Unsend Crash Answer":"Crash Answer"; } },
	],
	Rush: [
		{ type:"button", name:"First Place",       action:function(){ firstPlaceSwitch("bs"); } },
		{ type:"input",  name:"Set Blooks",        action:function(v){ setUserVal("bs",v); } },
		{ type:"input",  name:"Set Defense",       action:function(v){ setUserVal("d",v); } },
		{ type:"adtext", name:"Ad Text",           action:function(txt){ setUserVal("d",new Array(100).fill("1").join("")+new Array(500).fill(txt).join(" ")); } },
		{ type:"button", name:"Freeze Host's PC",  action:function(a){ setUserVal("bs",1e307); a.innerText="Done"; } },
		{ type:"button", name:"Freeze Scoreboard", action:function(a){ a.frozen=!a.frozen; a.frozen?setUserVal("d/toString","t"):setUserVal("d","t"); a.innerText=a.frozen?"Unfreeze Board":"Freeze Scoreboard"; } },
	],
	"Rush (teams)": [
		{ type:"input",  name:"Set Blooks",       action:function(v){ setTeamVal("bs",parseInt(v)); } },
		{ type:"input",  name:"Set Defense",      action:function(v){ setTeamVal("d",parseInt(v)); } },
		{ type:"button", name:"Freeze Host's PC", action:function(a){ setTeamVal("bs",1e307); a.innerText="Done"; } },
	],
};

var global = [
	{ type:"staticsel", name:"Set Blook",   values:blooks, action:function(v){ setUserVal("b",v); botinfo.blook=v; var el=document.querySelector("#ctrlpanel .identity-blook"); if(el) el.src=blookToUrl(v); } },
	{ type:"input",     name:"Set Banner",  action:function(v){ setUserVal("bg",v); } },
	{ type:"button",    name:"Freeze Host", action:function(a){ if(!fvals?.[botinfo?.type]){errorBar("Freeze not available for this mode!");return;} setUserVal(fvals[botinfo.type],makeLongText(1.5e5)); a.innerText="Freezing..."; } },
	{ type:"button",    name:"Leave Game",  action:function(){ leaveGame(); finishG(); } },
];

// ── Game logic ───────────────────────────────────────────────────────────────

function setTeamVal(path, val) { return setVal(`/${botinfo.gid}/a/${botinfo.name}/${path}`, val); }

function onUpdateData(datav) {
	if (!gameobject || !gameobject.s) { onFirstData(datav); } else { onData(datav); }
	gameobject = datav;
}

function onBlock(data) {}

function onFirstData(d) {
	var gm = d.s.t;
	if (gm === "Rush" && d.s.m === "Teams") gm = "Rush (teams)";
	renderCheats(gm);
}

function onData(d) {
	if (!d) { errorBar("Game crashed!"); leaveGame(); finishG(); return; }
	procData(d);
	if (gameobject.c[botinfo.name]?.tat && !d.c[botinfo.name]?.tat) errorBar("Attack complete!");
	if (d.stg === "fin" && botinfo.connected) { botinfo.connected = false; leaveGame(); finishG(); }
}

function procData(data) {}

function leaveGame() {
	if (botinfo.connected) {
		setUserVal("", {});
		botinfo.fbdb = false;
		deleteApp(botinfo.liveApp);
		botinfo.connected = false;
		botinfo.liveApp = false;
		gameobject = {};
		updateStatus("Ready");
	}
}

function joinGame(code, name, icog) {
	if (!canJoin) { errorBar("Stop spamming the button!"); return; }
	canJoin = false;
	if (botinfo.connecting) { errorBar("Already connecting..."); canJoin = true; return; }
	oname = name;
	connect(code, name, true);
	setTimeout(() => { canJoin = true; }, 3000);
}

var chars = ["\u202b","\u4fff","\u4e52","\u2f9f","\u0e47","\u0e47","\u0e47","\u0e47","\u0e47","\u0e47","\u4ff1","\u4ff2"];
function makeLongText(a) { return new Array(a).fill().map(() => chars[Math.floor(Math.random()*chars.length)]).join(""); }
function genCursed() { return makeLongText(3e6); }
function zalgo(text, h=15) { const a = new Lunicode(); a.tools.creepify.options.maxHeight = h; return a.tools.creepify.encode(text); }

function activateAuto() {
	var rejoining = 0;
	onBlock = async (e) => {
		if (Object.keys(e).includes(botinfo.name) && !rejoining) {
			rejoining = 1;
			await rejoinGame();
			rejoining = 0;
		}
	};
	var i = 0;
	var invisChars = ["\u200b","\u200c","\u200d","\u200e","\u200f"];
	async function rejoinGame() {
		const token = await genToken(botinfo.gid, oname + i.toString(5).split("").map(c => invisChars[c.charCodeAt()-48]).join(""));
		await useToken(token);
		i++;
	}
}

// ── UI rendering ─────────────────────────────────────────────────────────────

function updateStatus(text) { document.getElementById("status").innerText = "Status: " + text; }
function createNormText(text) { var a=document.createElement("div"); a.className="normtext"; a.innerText=text; return a; }
function createCheatContainer() { var a=document.createElement("div"); a.className="cheatcontainer"; return a; }
function createButton(text, fn) { var b=document.createElement("button"); b.innerText=text; b.addEventListener("click",()=>fn(b)); return b; }

function renderCheats(gm) {
	botinfo.type = gm;
	var c = document.getElementById("ctrlpanel");
	var codep = document.getElementById("cc");
	codep.style.display = "none";
	var card = document.createElement("div");
	card.style.cssText = "display:flex;align-items:center;gap:12px;background:#f7f7f7;border-radius:16px;padding:12px 16px;margin-bottom:12px;";
	var img = document.createElement("img");
	img.src = blookToUrl(botinfo.blook || '');
	img.className = "identity-blook";
	img.style.cssText = "width:52px;height:52px;object-fit:contain;";
	img.onerror = function(){ this.style.opacity='0.15'; };
	var info = document.createElement("div");
	var nameEl = document.createElement("div");
	nameEl.style.cssText = "font-family:'Titan One',sans-serif;font-size:18px;color:#1a1a2e;";
	nameEl.textContent = botinfo.name;
	var modeEl = document.createElement("div");
	modeEl.style.cssText = "font-size:12px;font-weight:700;color:#aaa;text-transform:uppercase;letter-spacing:0.6px;margin-top:2px;";
	modeEl.textContent = gm;
	info.appendChild(nameEl); info.appendChild(modeEl);
	card.appendChild(img); card.appendChild(info);
	c.appendChild(card);
	var statusEl = document.getElementById("status");
	if (cheats[gm]) {
		c.appendChild(createNormText("Cheats:"));
		var chc = createCheatContainer();
		cheats[gm].forEach(e => {
			switch(e.type) {
				case "button":    chc.appendChild(createButton(e.name, e.action)); break;
				case "input":     chc.appendChild(createInp(e.name, e.action)); break;
				case "select":    chc.appendChild(createSel(e.name, e.computed, e.action)); break;
				case "staticsel": chc.appendChild(createStaticSel(e.name, e.values, e.action)); break;
				case "cselect":   chc.appendChild(createCsSel(e.name, e.values, e.action)); break;
				case "adtext":    chc.appendChild(createAdText(e.name, e.playerSelect, e.action)); break;
				case "attack":    chc.appendChild(createAttack(e.name, e.computed, e.spam, e.action)); break;
			}
		});
		c.appendChild(chc);
	}
	c.appendChild(createNormText("Global:"));
	c.appendChild(createGlobalContainer());
	c.appendChild(statusEl);
}

function finishG() {
	var cp = document.getElementById("ctrlpanel");
	var cc = document.getElementById("cc");
	cp.innerHTML = "";
	cc.style.display = "block";
	document.querySelector(".card").insertBefore(document.getElementById("status"), cp);
	errorBar("Game Ended!");
}

function createInp(text, action) {
	var btn = document.createElement("button");
	btn.textContent = text;
	btn.addEventListener("click", function() {
		showModal(text, function(modal) {
			var inp = document.createElement("input");
			inp.className = "modal-input"; inp.placeholder = "Enter value...";
			modal.appendChild(inp); inp.focus();
			var confirm = document.createElement("button");
			confirm.className = "modal-confirm-btn"; confirm.textContent = "Apply";
			confirm.addEventListener("click", function() { action(inp.value); closeModal(); });
			inp.addEventListener("keydown", function(e) { if(e.key==="Enter"){ action(inp.value); closeModal(); } });
			modal.appendChild(confirm);
		});
	});
	return btn;
}

function buildPlayerList(modal, players, onSelect) {
	var list = document.createElement("div");
	list.className = "modal-player-list";
	var selected = { v:null, el:null };
	players.sort().forEach(function(name) {
		var pdata = gameobject?.c?.[name];
		var val = playerValue(pdata);
		var blook = pdata?.b ?? '';
		var row = document.createElement("div"); row.className = "modal-player-row";
		var img = document.createElement("img"); img.className = "modal-player-img";
		img.src = blook ? blookToUrl(blook) : ''; img.alt = blook;
		img.onerror = function() { this.style.opacity='0.15'; };
		var nameSpan = document.createElement("span");
		nameSpan.className = "modal-player-name"; nameSpan.textContent = name;
		row.appendChild(img); row.appendChild(nameSpan);
		if (val !== null) {
			var valSpan = document.createElement("span");
			valSpan.className = "modal-player-val";
			valSpan.textContent = Number(val).toLocaleString();
			row.appendChild(valSpan);
		}
		row.addEventListener("click", function() {
			if (selected.el) selected.el.classList.remove("selected");
			row.classList.add("selected");
			selected.v = name; selected.el = row;
			if (onSelect) onSelect(name, selected);
		});
		list.appendChild(row);
	});
	modal.appendChild(list);
	return selected;
}

function createSel(text, cpval, action) {
	const needsAmount = /steal|set player/i.test(text);
	var btn = document.createElement("button"); btn.textContent = text;
	btn.addEventListener("click", function() {
		showModal(text, function(modal) {
			var players = Object.keys(gameobject?.c || {});
			if (!players.length) { var m=document.createElement("div"); m.style.cssText="color:#aaa;font-size:14px;text-align:center;padding:12px;"; m.textContent="No players found"; modal.appendChild(m); return; }
			if (needsAmount) {
				var selected = buildPlayerList(modal, players, null);
				var amtRow = document.createElement("div"); amtRow.className = "modal-amount-row";
				var amtInp = document.createElement("input"); amtInp.className="modal-input"; amtInp.placeholder="Amount..."; amtInp.type="number";
				var confirmBtn = document.createElement("button"); confirmBtn.className="modal-confirm-btn"; confirmBtn.textContent="Apply";
				confirmBtn.addEventListener("click", function() { if(!selected.v) return; window._modalAmt=amtInp.value; action(selected.v); closeModal(); });
				amtInp.addEventListener("keydown", function(e){ if(e.key==="Enter") confirmBtn.click(); });
				amtRow.appendChild(amtInp); amtRow.appendChild(confirmBtn); modal.appendChild(amtRow);
			} else {
				buildPlayerList(modal, players, function(name){ action(name); closeModal(); });
			}
		});
	});
	return btn;
}

function createAdText(text, playerSelect, action) {
	var btn = document.createElement("button"); btn.textContent = text;
	btn.addEventListener("click", function() {
		showModal(text, function(modal) {
			var selected = { v:null };
			if (playerSelect) {
				var players = Object.keys(gameobject?.c || {});
				if (players.length) selected = buildPlayerList(modal, players, null);
				var lbl = document.createElement("div");
				lbl.style.cssText = "font-size:11px;color:#aaa;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;margin-top:8px;";
				lbl.textContent = "Ad text (no colons)"; modal.appendChild(lbl);
			}
			var inp = document.createElement("input"); inp.className="modal-input"; inp.placeholder="Enter ad text...";
			modal.appendChild(inp); inp.focus();
			var confirmBtn = document.createElement("button"); confirmBtn.className="modal-confirm-btn"; confirmBtn.textContent="Send";
			confirmBtn.addEventListener("click", function() {
				var txt = inp.value.replace(/:/g,'');
				if (!txt) return;
				playerSelect ? (selected.v && action(selected.v, txt)) : action(txt);
				closeModal();
			});
			inp.addEventListener("keydown", function(e){ if(e.key==="Enter") confirmBtn.click(); });
			modal.appendChild(confirmBtn);
		});
	});
	return btn;
}

function createAttack(text, cpval, spam, action) {
	var btn = document.createElement("button"); btn.textContent = text;
	btn.addEventListener("click", function() {
		showModal(text, function(modal) {
			var players = Object.keys(gameobject?.c || {});
			var selected = buildPlayerList(modal, players, null);
			var spamInp = null;
			if (spam) {
				var spamRow = document.createElement("div"); spamRow.className="modal-amount-row";
				spamInp = document.createElement("input"); spamInp.className="modal-input"; spamInp.placeholder="Times..."; spamInp.type="number"; spamInp.value="5";
				spamRow.appendChild(spamInp); modal.appendChild(spamRow);
			}
			var lbl = document.createElement("div");
			lbl.style.cssText = "font-size:11px;color:#aaa;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;margin-top:8px;";
			lbl.textContent = "Attack type (rocket, inspect, pay...)"; modal.appendChild(lbl);
			var atkInp = document.createElement("input"); atkInp.className="modal-input"; atkInp.placeholder="Attack...";
			modal.appendChild(atkInp); atkInp.focus();
			var confirmBtn = document.createElement("button"); confirmBtn.className="modal-confirm-btn"; confirmBtn.textContent="Attack";
			confirmBtn.addEventListener("click", function() {
				if (!selected.v || !atkInp.value) return;
				spam ? action(selected.v, atkInp.value, parseInt(spamInp?.value||5)) : action(selected.v, atkInp.value);
				closeModal();
			});
			atkInp.addEventListener("keydown", function(e){ if(e.key==="Enter") confirmBtn.click(); });
			modal.appendChild(confirmBtn);
		});
	});
	return btn;
}

function createGlobalContainer() {
	var chc = createCheatContainer();
	global.forEach(e => {
		switch(e.type) {
			case "button":    chc.appendChild(createButton(e.name, e.action)); break;
			case "input":     chc.appendChild(createInp(e.name, e.action)); break;
			case "select":    chc.appendChild(createSel(e.name, e.computed, e.action)); break;
			case "staticsel": chc.appendChild(createStaticSel(e.name, e.values, e.action)); break;
			case "adtext":    chc.appendChild(createAdText(e.name, e.playerSelect, e.action)); break;
			case "attack":    chc.appendChild(createAttack(e.name, e.computed, e.spam, e.action)); break;
		}
	});
	return chc;
}

function showModal(title, buildFn) {
	closeModal();
	var overlay = document.createElement("div"); overlay.id="cheat-modal-overlay";
	overlay.addEventListener("click", function(e){ if(e.target===overlay) closeModal(); });
	var box = document.createElement("div"); box.id="cheat-modal";
	var header = document.createElement("div"); header.className="modal-header";
	var titleEl = document.createElement("div"); titleEl.className="modal-title"; titleEl.textContent=title;
	var closeBtn = document.createElement("button"); closeBtn.className="modal-close"; closeBtn.textContent="x";
	closeBtn.addEventListener("click", closeModal);
	header.appendChild(titleEl); header.appendChild(closeBtn); box.appendChild(header);
	var body = document.createElement("div"); body.className="modal-body"; box.appendChild(body);
	overlay.appendChild(box); document.body.appendChild(overlay);
	buildFn(body);
	requestAnimationFrame(() => overlay.classList.add("visible"));
}

function closeModal() { var el=document.getElementById("cheat-modal-overlay"); if(el) el.remove(); }

function showInfoModal(title, value) {
	showModal(title, function(modal) {
		var box = document.createElement("div");
		box.style.cssText = "background:#f7f7f7;border-radius:12px;padding:14px 18px;font-size:18px;font-weight:800;color:#333;word-break:break-all;text-align:center;";
		box.textContent = value; modal.appendChild(box);
	});
}

function blookToUrl(name) {
	var clean = (name||'').split(':')[0].trim();
	return 'https://ac.blooket.com/marketassets/blooks/' + clean.toLowerCase().replace(/\s+/g,'').replace(/[^a-z0-9]/g,'') + '.svg';
}

function playerValue(p) {
	if (!p) return null;
	return p.g??p.cr??p.d??p.xp??p.ca??p.t??p.w??p.f??null;
}

function createStaticSel(text, vals, action) {
	var btn = document.createElement("button"); btn.textContent = text;
	btn.addEventListener("click", function() {
		showModal(text, function(modal) {
			if (text === 'Set Blook') {
				var search = document.createElement("input"); search.className="modal-input"; search.placeholder="Search blooks..."; search.style.marginBottom="10px";
				modal.appendChild(search);
				var grid = document.createElement("div"); grid.className="modal-blook-grid";
				function renderGrid(filter) {
					grid.innerHTML = '';
					vals.filter(v=>v.toLowerCase().includes(filter.toLowerCase())).forEach(v => {
						var item = document.createElement("div"); item.className="modal-blook-item"; item.title=v;
						var img = document.createElement("img"); img.src=blookToUrl(v); img.alt=v; img.onerror=function(){ this.style.opacity='0.2'; };
						var label = document.createElement("span"); label.textContent=v;
						item.appendChild(img); item.appendChild(label);
						item.addEventListener("click", function(){ action(v); closeModal(); });
						grid.appendChild(item);
					});
				}
				renderGrid('');
				search.addEventListener("input", ()=>renderGrid(search.value));
				modal.appendChild(grid); search.focus();
			} else {
				var list = document.createElement("div"); list.className="modal-player-list";
				vals.sort().forEach(v => {
					var row = document.createElement("div"); row.className="modal-player-row"; row.style.justifyContent="center"; row.textContent=v;
					row.addEventListener("click", function(){ action(v); closeModal(); });
					list.appendChild(row);
				});
				modal.appendChild(list);
			}
		});
	});
	return btn;
}

function createCsSel(text, vals, action) {
	var btn = document.createElement("button"); btn.textContent = text;
	btn.addEventListener("click", function() {
		showModal(text, function(modal) {
			var list = document.createElement("div"); list.className="modal-player-list";
			vals.forEach(function(v) {
				var row = document.createElement("div"); row.className="modal-player-row"; row.style.justifyContent="center"; row.textContent=v?.name??v;
				row.addEventListener("click", function(){ action(v?.value??v); closeModal(); });
				list.appendChild(row);
			});
			modal.appendChild(list);
		});
	});
	return btn;
}

// ── Firebase / connect ───────────────────────────────────────────────────────

async function genToken(gid, name) {
	const { fbToken, fbShardURL } = await fetch(JOIN_URL, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ id:gid, name }),
	}).then(e => e.json());
	return { gid, name, fbToken, fbShardURL };
}

async function useToken(token) {
	const { gid, name, fbToken, fbShardURL } = token;
	await connect(gid, name, document.getElementById("icogmode").getAttribute("checked"), { success:true, fbShardURL, fbToken });
}

async function connect(gid, name, icog, reqbody=false) {
	botinfo.connected = false; botinfo.connecting = true;
	botinfo.name = name; botinfo.gid = gid;
	updateStatus("Fetching token...");
	const body = reqbody ? reqbody : await fetch(JOIN_URL, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ id:gid, name }),
	}).then(e => e.json());
	updateStatus("Connecting to game...");
	if (body.success) {
		const liveApp = initializeApp({
			apiKey: "AIzaSyCA-cTOnX19f6LFnDVVsHXya3k6ByP_MnU",
			authDomain: "blooket-2020.firebaseapp.com",
			projectId: "blooket-2020",
			storageBucket: "blooket-2020.appspot.com",
			messagingSenderId: "741533559105",
			appId: "1:741533559105:web:b8cbb10e6123f2913519c0",
			measurementId: "G-S3H5NGN10Z",
			databaseURL: body.fbShardURL,
		}, Date.now().toString());
		const auth = getAuth(liveApp);
		await signInWithCustomToken(auth, body.fbToken);
		const db = getDatabase(liveApp);
		const chosenBlook = fblooks[Math.floor(Math.random()*fblooks.length)];
		botinfo.blook = chosenBlook;
		await set(ref(db, `${gid}/c/${name}`), { b: chosenBlook });
		botinfo.fbdb = db; botinfo.liveApp = liveApp;
		botinfo.connecting = false; botinfo.connected = true;
		updateStatus("Connected to game");
		onValue(ref(db, `${gid}`), data => { if(botinfo.connected) onUpdateData(data.val()); });
		onValue(ref(db, `${gid}/bu`), data => { if(botinfo.connected) onBlock(data.val()); });
	} else {
		updateStatus("Ready"); botinfo.connecting = false;
		errorBar("Connect error: " + body.msg);
	}
}

async function setVal(path, val) {
	if (!botinfo.connected) { errorBar("Not connected!"); return; }
	await set(ref(botinfo.fbdb, path), val);
}

async function setUserVal(path, val) {
	await setVal(`/${botinfo.gid}/c/${botinfo.name}/${path}`, coerceValue(val));
}

updateStatus("Ready");
