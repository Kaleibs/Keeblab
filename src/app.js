"use strict";
/* ============ utilidades ============ */
const $=s=>document.querySelector(s);
const NS="http://www.w3.org/2000/svg";
const FONT="'Geist','Inter','Segoe UI',system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif";
/* subleyendas japonesas: hiragana de la distribución JIS (la de los kits "Gaijin"/"Hiragana" de sets como GMK Red Samurai).
   Fuente: subset de solo hiragana de Noto Sans CJK JP Medium (licencia SIL OFL 1.1, ~13 KB) para que se vea igual en todos los equipos */
const KFONT="'KeebKana','Hiragino Sans','Yu Gothic','Meiryo','Noto Sans JP',"+FONT;
const KANA={"1":"ぬ","2":"ふ","3":"あ","4":"う","5":"え","6":"お","7":"や","8":"ゆ","9":"よ","0":"わ",minus:"ほ",equal:"へ",
  q:"た",w:"て",e:"い",r:"す",t:"か",y:"ん",u:"な",i:"に",o:"ら",p:"せ",lbracket:"゛",rbracket:"゜",backslash:"む",nonus_hash:"む",
  a:"ち",s:"と",d:"し",f:"は",g:"き",h:"く",j:"ま",k:"の",l:"り",semicolon:"れ",quote:"け",
  z:"つ",x:"さ",c:"そ",v:"ひ",b:"こ",n:"み",m:"も",comma:"ね",period:"る",slash:"め"};
const KANA_SETS=/samurai|night sakura/i; // sets con kit de hiragana conocido
(function loadKana(){try{if(!window.FontFace||!document.fonts)return;
  const ff=new FontFace("KeebKana","url(data:font/woff2;base64,d09GMk9UVE8AADNwAA8AAAAAQWwAADMcAAIBBgAAAAAAAAAAAAAAAAAAAAAAAAAAGYFeDe8fGyAcSAZgDggAVAE2AiQDgUAEBgWJIgcgFyQYgUAbZkBRBBsHoNnwHEvwVQFPhsaLiFzS2gg6PhNWqGoThuE/nX0RSqiwXids09TZmC7xMkKS2SPcrFlLAgQCFIoWUjMuVYGKODWgotdSu+uLirbnU7nV/2nqd2XOv4oOVcmKGzOO+UAIcRICARIkyMKIwYo5T0Ru30Q5NP+Qt/c3AJjAoO4KJbFcusygaZYcl2gfzg8E7CBP8szcrhRdxmpqL0sj513Jk5FmDhDbA8a0CZcwpl0vGGHNGNsBapM4hCW+9Ij24f/55vz/r0lYM+vOVc6dJA/SFop4DarUkCJe1FugiHhyIwSCVaCOeo0KxaSmWIWabbo2ff6Xrix9v1uz1hjVRo1RKtdUaUyYuhxkduXmyEGkUs/CnzaRVkataQ6YUsLokmgBx0cmiA4QsssvCCNTtNHFvuzOtpD5zikMxrrEl8sC2obLFzGOBa85tGFibxEgABBgUgAFvrK6sRPS9sbSLJQeS8EZKD1H5ycgLTCFC6M3vUfD81CKgxPG42u7xEhw4RMiTYmgZ3I8dCiPNqkKHFKjEJmbGg+NNb7wVCC4sLQwN8959imwZiGVH8uAAKwHFIcvr2VuXggvdIzOL1fUN0wvpn8WUvTCN8u77dh2niK6tqPQtgtvu8m2he5LEcnBYw7GnZoFJy8xVwoUPFeI7iiAQ4fEmO0maXtIjHcqIMZt7zSAgBCnG9s4KfT0U1+/GjRXrR9WlAuV0msk2hW4PKkUjJK8Lhx0EqpP9siyPlD+j5A6yiM8RxFX01A3P+4hjNRh+dwp17fK87t8fLdKl9Kxdi8/Nhpefqn6q8juflZqiIr9ExHSmJzxxfXN7d39/rHsx71fvOen8KtC0nUXFmfnFhbMKJG4i8gRUysTiux4bDOkYBvzlApM+INwrG5biZ+Ia4G/7gPF/0vjt6XY2lO2UZb9u/GsX4yKE2IEJELYhNiK4ciW7u3iRMTNIgIsZF0EwOoGHvjrhoHHpjvj02fVcU6oC8fgw/E5+E/SQLbohayXrbG/uGnexd/Efy3UCHtVk6r7VT+pj9Jka9Y034u/dmL+pvG3lfRheuLvUX//pk/4p/I/e//5y5jvX5n/uvNvp393/kfvPz/NkX8J/sv/r4SxYb7ZkrmEY8QN5oIjG8+GV8Eb5n1zHlcyVOpUDuL/H39h3an1RutHNwSrMCqPVQ+rPthovLFWbZdao/oG9XaN9RrvNGe0xNrswlk6SjojOj/Ss+pu1fX/jKLi73vTNtPvDViNc4eBb0u6R/UBdrfbDbh5tfTnvX+UXrMQ2a1TRf/AnZLt/iPsd17WbMP8XcdZvRWT25wdB+fs5w3HjTk0u3kytpmY7Nx2Z73Sna18POsHF783Px7qLQ1dpfTbrt/ij+Xl6lPceMSm8yr97pYhGNXmfNC12BfoM934kpS9+OtMsspnVih4IdmcpJWtWaggv8E5OJvWCjVFhCib3k5VFR6ZDyt0d6m0hUh2EIGts6ocamcVH1VzFAuQuOiuR46780pErbNq85VwZcjpc3KPwqvwwTvDYwt9IlM4m9gaeRPX2bUHPZOVL+8l6F/3PZEA476ze7KhQVnVQTFir79DLAbye1W9w41V7MrWkrEPYYcdh/gjYj1rjUq9+rg2MjvVQ0Q2+lGzB9C6Ig+3lIaS7ZKkKMnAnvjlsuB12fpY5DPRME+hcoqz8y6tHapKiAyhTpVw/iHJYZbbllLZD0SiRwT1HlNW0RVWkZ8qSk0AdDdCjDYzO/pD/rM3hmoig/i4x+WL3YFDQXkYPpt+BugmuH+8H9M3/iyOvKYONo8jbmwnePTGi2IkYx1ge1+jtk0ZeSvFIE3nAy43yL2hGJvknmOf6Bu2TCBcsYcR6UuZojU09ebLS5NLyzf4xvLdVaaY5j3yDhBEhCSTC2/H/SXIEWuCcWrZz158zLtzeUyU9/P3vSD2pfDrAni+od8HksHPG6NFvo97quQIa8erxWMU9SNWNvThRDxScz60HxT5wxAo9cP2e0nSllJQeeZv90wTc2vCRnEQOLR6eQ7QZe46ODyKuLqF4CmbxFgyKHEgotQcWkohjsxyEwmFsipHPbqeOVkatfj04MTgevAEenQz0IzEH8SBDMPlVOgc/5tCWL10ixjLU1bXcmjt4ufAEisqhScNxUNaBK/cLPYygjMOJBu8DJP5wQpF/bTOMRfKE9aoEZy49VuLyPE+jToa89fSJYB0beCSIDC+x/I5Jz7cIMKlBYid59D8RzMj3XAhDWrG/LAAVs5vLEGNqXvPcOCARcD1dq56h7JGQ6tc1DMrRoMYoawpseduZE5KgtoI28uLxth+/ontWGb5dc1L5WZz38Ffv8ZcHV+brwuBmhrB5kIXK3e2nCdlyaaEUQPeJ7qdx3iXXup0cSJ7J8kNerEVRGGJFx4cJPmnD6Tlvu7YzpCiBSU5+9kWuthw6WyD32J02e0mQLcnoXbMv4/JXPX2Jhl2LkL4DGe1zJ6A/VSOqlNZpuDuHNw1zT8PjoYtUzojDfFJFo6UiImJD/hbNfF4O77bp/mCXjLrf7Zgxp6sfG5Lg7NnfXY/On969/eXyLIYm8+kAIuzH2w/zxv8YNAXiewHy/bc2DyBvOOvdw+SnPr95ZPhfXndL+ga/E62SccS//yyLWOz+txeB6C1Xl6E34EPtH8bNgrwyqMvm9YN29dD/N3lFCVo8IzKre/IRp48xq19uZEIxlK+CrEe4e8P0Vk0JKavJ4ax9QP19u/k7gKNxR3l602R06QIqj0nLg2YZtHDW0etSAsb5kSdOFYo0CnmyZ3MWVGaTeoBRC8fPv6eC1h3Fs1tHJrmO4SYLQaYOVezpvRQ8ErineluuOSdcZnoBJdmrUCdFZbF8rtw4aG35vpiA9tnPyG0BrUBvnvHw0A0uRyHV55+2InozP52uJbklhUj9TYtg17gnOEDrFmxlPNpYPMVQ2hp+nPOnymjiuUIdSUVXYCDgKtCHyY3qZJTMGKoDRmUojZ5FH343KWvyQkVYnZzryKL5gZd83HS89Iu5lDNBblW57r40LmZr/A5MEb4S0WWBw9n7HevJYcJRRbQaUb9BZbRj9m4+yqy73hMO/zzod3HesDFkqqDqo5gI011rcng5FsKKMr5nEM628ytu1uebJR7OH0/4aRJDhVKLPgd4imwjL4nhUNuBhbJ7ggIwCIX9kFus1eciYvbc/xkbBuk+S6vhmZN/GdGbNEB0REGgj30+16+LDUvkJIvLP3gwXxnaW9Nyp8kUC4lkORKdAsRlaCmSkFmAIbpIArfa+FZU2e8znIxNgRTkjklepA+E/JCQFfOqfH3UUF6S8ehi2hbTzJz+X8cGN139XuytOM1W921hky4bNl9hfFMHy7vy0kcZpKGZ+RztlEHzHxtlTho2powt6M7q8pclcVUhplEYwrQepY+mkfJLvoZFYwHQ3BURWntG/fTpqQD9PlevpRZFkjJZ0nGwYN5jtLt5BJTR+xzLJoUadpaf28imGg+Ze95J09ccev2utNOvIR1yqDsyZJHxkuHLSWz75Phqg267fKckjJzZsko/SxGdR56LzLtMZ3dOZ6/7ny7B5LNdN78Qjao+jOX40jDOftrC9bDfYvj4CKavlXriIcCbkCrXd6CZfQDJj0grCN734tph6AZULSIeshmhr0JOF2/LZtcjGmDNkAYXSNRobC9VszwBil0jkK4NNhozg5uOUXB7gkv1wuAqgoiUZhWaThrexymW76D+nXoWGiLF8slwkrKbmqsEAucHVcOhv+6/sb7zZZUX91T46RewnqYWdGzRNYY4noBgMGaocYOGphRVxBoxUQYG+tnrNDbqhwTFVOF6h8OMjBGYwzs4KbTyb4tGdGVdMxf1m65XrlLOS9GZxKdZbycC2grSdK1GpsH4mjWwTiAMOCreRY5O5w6+xmheZYeV5qU13ddQy5wsMfh7dr9eW0iuQN+vQWOybdYwf3Qr9mby9XeprUH7dK+0n0kjNMQAwo3nQ72mOSIrqID33ivHJd8XDkvxgjQjMC4gZqSNI3PyY/BiXR2PHX2U0JzTYegwp779HzhX46XIJSWzJPvfP7+OuRr8TbqSeUbyciaAlW5m9QEZhhNfdLpY1gImBi1E01TMMqH6XWvfjulT1myhGZA2xtj3/m8/VcVfMdV1ZeWYbirsqScL5fCMvoRGx+WWr1v4eKu1H5OpPkx34LGGSLCuuhz4eimvhb0BhMgCBct42btHzLTjB3ZG0QKGBe6s/NV48DJnlgvxgp+CrEa5E+D6BDQlHOajHuMW51/PHVC5+cnH2IeFYhS1mC9/zuy1FMVt+lNlZMLEXemypeshx37/2AsEg6lHThZGk4dyRuoQyZTccwk6QvBQwxCHtrDMTlVgU6Tfv+PRtZYXUpG4Cutfeg+CU0bYFP0QhJ9DQuVponiomy6PUeFd4kd6lRPtIfPksfc27On1aWpg5Z8PH6jb1GWdqocPHZ3Sr5kGz24X5mTpVeTjaIf8FGfh4auGZ6GTy57kjtw1WxQSp+Hg5J+VPxflwFNoURpGE9/uT4Hz7cYBws/1TONYTpofj2lbLJIrDu4QQMrfFst2/63lS0adkf2CF/Uxhd1GUDLv9oMpse64Zgn5IJ3m7p6YyvRnRCsBxTNwrvRuC/ihndaOsvR9uJ2uBa3km2g7ChHf7VOnJcp8uyMfD3tLRDrD6qgUlj0iFEFXfYs/ZRoFHWrgr4KWD39Xnw63p+sJCJ7mq6Ra0HeD4k2QX0M5EdBWpjoAaYkdUfbQGqG+zYgt2j37IJfaxKIh7G+L6pj5o0YOOriImTQ5lzLqhTShAAyPEx4JVCPEfGKBJ8MEF2VVEsqnBWrKYlzuC1cig3KMDYIm+chJlCgdZ/egnnUAyEQF2g427A9o1TyKYi/uPPQqQr+ym/19H/x6XhfqpIMS5rCrHTQ2bz/CJMQ4wJCr0mqJWXWhtWVxDn8FlbiQ02pUHwLk03X5EWrRPfTTmej4f4cv2D3vEmjh3ju2+yDqpiX22Vpjr64AArtfrF6nIjOfmkBZ+slyW3pvlwS0NtWz0PFxgvSQX2sVYoFERfeFU/wfQJJXja7mcxS4WGev+nvE7MLupnfmd/Wy0VU/sFAvaV2KRWQYIK18S6ftfaaiLyfP8uu/SKVXRD1ME4afGTHCER1lt6Qz4jB6FliKo0S9dTEBk9p5BEcdexCuUSR/1dzCqL1aT0NTik3GcFlo+Bw7d58brzIwq2U4njssbR2X057+Ib/b7DHUL7xYsmAPt4qxUKhXV156ZzMnqURcqoIvql2K2WQ6LTyrth9xmAff45d/bUktAG0kxRSWWp9ASPBYhGN9RRlSc6Xc+lfL8/WE1Cy8YI4xgdZ2CMR06J7uVffQYlmym/uNjVwyKcUpZ/LgE94YPAIjtmUq8Npcfj091Cgn3LroUHlgfgfGpeWHqxU49Gy3zS/KoFwRYJ2801TsB/vHj9piwpO0yvLTGaRoVLVID9EKokiNMPs+0tinJSOeOVtlOB0+xSjP8mBb1gwi+5qcHo8fetPu3W5xO8bl0WVYORbTPe/v3vipFWZX1lydFUGBRCfn1fPNqZoF/OI9iY9cThet62oVnIpCNCjaBf9iAtQAgXH6rfnU325OKTlFtmEHjt6fEI6jUaGCx4li8mJXHfpdKl+BEu+sCyLwdYwQtOI7rcD2pghRvBv8SH4iIC1Cyvo/EWGiZA4rWCUa+FYi5UcQCE3gM3A2IZedOaKHnPFVAIzZQvmSTv4xHZIH2/YDw1IIwRFZVapgOIjP87LiJbTZEEUIUEhiiIPU9boHAOtkVZhQS4rSvbiTNVvz9bpTg24XkWr6IdswnUV2W88ugP+KTMvgo4KWJuwKiyFZQg1FxjTmY0wWrP46GWM1+0tCs9qCnn07EL02wNN9uHCmnqG7qjTQHR31FoJY+QnjTazDTye+HUvVTxAQ87mKMOWB6K1teRFNYKvDYKZ2zDjgE79BWYXNEp03qVcc8Nz0rEiWqIgOwVojeAXGeqiMXYKqgoV5P36iDZhjEKkJYQ4ktKUfLdXVsiy3V1a/hah9UJ9EpYqt3iA7MGZrH9P+udJGxAQBQNn6XZL27Fa7FXjmcNDV9eRFzBQ3oEGcjIJcLqmSEiVBNrJHFORK5RXZHHcGLOpGPExKqfiDrl7ysrf/JExXTzoUSFW3xNDj0HLezfusBNTra4ZWppD9mgRvD9V9BFBqwOxuZcw2TRY1DJhgIjIZQ6klYA+u3oz+pESm16LJ/+3VdIH5it71LDDVqrgZXNIvwrBT1LEjdpYcHZiPz81C+5dvQgDSPDK+bpVai6mK8b4FOsUclVuEvwe4o0J5WiYuFOg4WTd9jw/EdsOgetRrJ2ofuPR3+zbv/NQgRjIOThsyT/Pz7zTZTPqMMXBnRzNBb2ziPafDAujsfQk1DugWYYY2rYoVw+eZ0bQF96seHXBulxsnIKqJx2bLFICxdCAvv47E+WIgELL8xwtpspFdybR9quqYKh6CWKpSoxaAjmZDLDt/E6yFNjFPKGCLkW7yF2rFQLpVewiIPibrN9aZMbjWiDNt/R6aARcWnIV2YARZ+NB873ruZjNmDbQxQjS8urjWAQcMW4H2qes42FyjYEfLd8aX7rNfzcGtlNTLXFH2B50vHOZiU/OmVIxkF7jscXF/0ceX8cJCrRepdd1k07W78jxNeOSZUPC1Y41o1r4qy00/AeWXEMqRNUB2TpHKqpP5Bgxfrtcjx/LsRt8f/RcIu4M2yz74U+kTRJU9wbucPf/sQj8qz+NX+3B0Av3NqSeOtgE3YxnIoBY3/Tm4HV2D0RHJc6xicPmoY/fLJSjM4mYsjuC5+EjaLLi8BiPNLq1oyDUl7PQVVlxB4EP1v2zZ/l17JGwa1SOH5pn3Ppt/Tsb88WkTMIuOsUWAR7Bl4G4ghC47B83PaD4yA/zEgr0bJ/6hpTqEUFdRTqLzp1jmADxQbYdPRU133swzwAvgm9vL/q8vGbtt6l/knmnhxrBbnD8lm3UkAK09KoPoo0gZEFbaI+r4HzlVTJwyI/4UwpDa9nYVEZkeUyz3+Naj+2h9P/PYyyTWPCLJRvty9vKQ+2R9rdDfMiYIrhbNoGkXNimklUazN4VjqWW7KAjBdW1pvi1TCKspO2mRmEFJ3A2U3/q/+tufNhlSQsxwmUaFLVTqVTjr1vYmvIzLD1lyutdgJZ5eRo5DvvspWA1WWYMofiklChlG9794XrsvepEZtkF8ELGQS+oNqLPWnhYtzszvW42TOhuzm1bx90wZv8QbDSwhnUnlc9MOpbNi6CEBVGhz+9BmxNQRHez+FTAJxeDSNvS5Di5bcLt4/JY70IeN0YGU57c+CMmpkFMJaKgelA/NsmFNnORYVk22WWJuIZPayMAsUTSoinRDCx0uCttb5BdBCYPVkazB8HqPe4jcIvlRL/VO/puNxoOD+Qy+3c8J9cq13/VLTCREqyR8S/emgnPF2qkKsKiWnJCQuAEBdDDyDxXpVcK7Uun7nfegYBxrU3h2DZi2+2xeUNyvSjHFvCbBRDfvuE9u2mMKh9BQsmSE/6fn5tASPbb7l73wvfbnyd2n0qRi3EhNSQPPWdCO/g4HwBlV/iRCS6UVwMRXdnWoWr7ge18SZPkxHl31Or6cSO2utN9FHaJHOewuvndfDdb8ldL+QPbcyQt46pRzNqSYhC7W8E8Xb1GYlY/j4+BB/3XrRKsXUn+PA3gmbCEPMY7mGOcLpqGKccWKEpR/eXtDJywXrQzjiEHgpbGYjvWzrBe67SwFT1H/OnTC2AwckK5fsX5q+0SoHmFngNE5cJ2VUq9kkxFctoEL5fSFvoGMv5a8q/rb3zYaUkLKYSqNChop5Lpxl+3MJCygYw6BVZj3E8RzbaOZ4+OTtx9t1TtkL5d/Q4aSpJkTt2Fo5pdQUDYOXXOvEVEuoT/9kjxEfRSzD4u3So1g9KYtrZ6I0lHdnDvePITv4Q9EFlhq/Hhl4x7/+jAnmaF4kfyS/QfR6Sj+kED+MB2y/F0O5WLFabEBIColvVyHkDzeD0RiMuFbWpZtZIsTD6R0VbNDWTctfRf16ngButh0yrETUil6H29s2ODY+rNpOC2xeFI7b7uuGg/UIcIbLhmb14bT+6AeGt6UiWyKukfHr7kvCcxhSWxlE6d2S1JkbF3SYoeKi5Tj08YKezxvTdNsfFsIBYLdG6Wtbws5+8+xW5/2Q9Ex4YvV/Ev3fOS842JqJNAs/vG8bTw+XczSlXOSB2sh4PN0hVjRQc2rTNEu1U5WE59acjiTbfENR4/Cbcdyjt7g59ioFOPYs6YStbw3G48ylZ8GtsGwMJBxrPw3BVSXeo3WPmWC4xNAioeY1CYTBuaCgNofURvgV3SnaTP5ZyAY2f2FNK1pE74466tn3g36XcHx8/sLKoTifv75z1LKEHqE+pHy8VQIhFq+1HKZCQMq/Mzdv3L5mqoNnatvzbpdnX81VBojPhTPMSAlE15DBMOHQ9mhs57YNyEdS9C13Y1chwO/CBy2as3BTOyMka2DLDBncZxFWLWwKh8HC18bBZNz62XNb66R13UApnQYSumIS6e9uXAoPPCJkuuo3cp7Amfu/oeXn2ljeK7a1su74XEhk84ht6zu2YwfpkWZ+0ydsHuoYM1YluNvDkjRl9efPtiaIRDy5TcX5yURvHX8+rt0t46CtibehNwsm5Hmp2yntxQb5L/sL4ukkK/5QdBVX/9j7rY+S+r6y4TE9evT0y6DI6+7A+MEHh5kzvJ3/fAXVjROnnWFxei8PLw0Z8PHI7n3PrcF1X/qvbEgSnjZY37ps/eMvrPdT/ZzNhM7fnSeNps1iFvbKP9+H5Ebm5qulDIGIAuQ2qyZMHkWDcSc4fc8F5TZzW2EtMJwXLQUmB5r1KJLkd3QLobZPBzdDTGc3iSm79lZZll5KevYKe/zG45zc3eujU753TLzNTjsRE2O5zVJZYLO1SSOgezdkVgmyXJMmehs+FVaenlVHKeScwDib+vv/ZhdxpcCFQzRy91Oh5L/enKGgvpaqT7VS3gbOCWJNjszJ23cvnQdDis6g5j3JBHsZl9rXiVXmQBJnqrC3aJdslEd6qQ9feoL3oC44MwdP0lX9g80jxIV6Lw+iLh02Ub1mkuHlQfocdnJBPaAR14zXYusCtG1QASvcclQ3xZC5bZKKZg9UxUmqRAlyK14paiYwTmttPWvPcPn0rfUZ3koEqKjqnnS0bDUICIs9A+Fz0JClvYt4uWNXMswCTRcJdfz1h9waMFc3I/6ZxvV46o+B7EDkmey/BAwr5RI8ns0sZTOkZb5LvoQsHu2EI53NsfHHd/rE5SkR+RIa5p6xjhnve2eZh6GmphZ528pfCi4cuVsTHPy05i7x1xkrQcTi9EThIrv7JnZ3DDm/lK4mwsplZEML7IVyDSJWbPiqRwAt1kSVFFhMV1trMIk0tZaqs/c4KU7GA5PPuQLxy89N1DxyFXzu1lwuHSmjmM3JAvujO9l57W/2Rm1mVbs7bkahQpgN77VrpuXDGCN+zN6Ttsu4BIfJ0Js17WBdexItIYZRdu6/cVKxTLK18gIgNi9qQo5kyhbpTcWLaoLq14ntD6h1wElQpJi4anRFjg+PSLXXUGlZyuV4UroR6D1WSxWF7pt6QXFFQ6BYp969oCZ5QYvthpJ1LV89I4JzCwX/z/mVuYtnfEg2EHAPbPQS7jMdXRH3F6OtzjHcni9qGKiNsXfs25+OMTv7BVJhtxR8OXZgzIlx+96RGl1ti4FtEqPWDkM2wgFrxwWDfFz4O1E0xB+AHpQLgfiE2uNHUUFXvrtdXVp2BJ4tM6qx2wtPgs8M3mQUt45573TY03tl1w7TD3CIQde/zhbLZaiQvtn48Zdh8J+TSjPTex009AjPeEbMY4YQPv2Tapow27HJxnD0gzfAAjZkXFsuJHeDg7VNjn4XL63JukRJ+YMzZaXEKNIsk29iRRn6qJAWLU3vce558XS0LYB2ud4sz5L+ck9uAvN67p0/7EFukAXa5DM1Piz/Df4HbRcqBCZIdumvQhtE078wER3ZB09Nlmxri0XC+PI2pTiH6AWfOqLK5LnY6dud1S8y9pAV7CRqiEH5ctKZMI67YSJYztUIscF6VZiyf3h3tWp5R73I9PJNUYvpIfDs1fFqVW0ClQFXfPAHVcjM6DBKcnECObCE6s7iVSC6MOeA3AYFmrlatuaL2Ggj4IEZWLutSsMgezbHcX70re6cNJvJMf6U4oIvDT2mVwDpig49aA2Je/WGw9fXiE32DcfDAWBfTr1SwUag+lzWXdK4BFPmq2HcdCEmuI5zjt7yDlUdjcoSfKSOKJOZs22/O47hZLTMjhcv218mlxjEvhDtbkqFQ3QSQrklzzTbMjKINVCzmeMNbzIamu9vh/ffJcXpg+iipf837er49BpDJCnKQpqpMHNzL7ZQcrbT3TdzKjaQ8y7xZsq+dmMpcdN4/4AC3nygmYux5d5+3NuKGp68vZIhOV4VqqFeGSdmP1kehcAtZbFNb2oX2pJufThdbzLpDd8x3n2AzR/faX1hp63PDFt36R2h3ic+lqEyk2IKbXfbSvxwqxZ+8Bnbd+ga5qiP19V/BTWyuxunfSdkA45LwpmDmZ7MyaSuaiLWNX7gthMgpTB6RuQMvdKineuxXafmTq6EV4wPUNeca6nYVrR1ofLqv11c6mVjOwed8IGvdi/mrUcQDVHRWpGfR16Kk5R+8T14CCqv8FWhr4+O3j4cAGD/erN78ixerE1I4v9t7igefBEhhJNy9gfG40d3BBIj+5o5Qux0+6dmRazusDmJMJPtFacKhO0cV9WxZMqVZuMfvEJqDlVyWKmgLZbm2ZL0G5y7UJmmauyznCEfvP5j7OonVr7deVMqJszU6qAgq89iBeg7u7atsJFzxfqfQoK7QTnhTbORuu+XQOOHCuUJCEM/zXuE2BfbeH8DotFLKDgU2WOoceekDroAU+rP7KjRlszZSD/UFaBrUPQQ1uGsp8xJxIflGXIqHygzNYi5/HbHvlSa6B2yHEipSP39ZNTXN7BAV1DtPyi94DFYFsty7D56E0mdd4pW4djioDW7T577lFY+II79C6dc46yBlRhqakNkCB4w5kM8LVrt5Qa4GXKxUhRT/thsJazsW7g6Lq61ZhFq5XkPqwoQ/wvfn7tg0S9mfpvtSUvYmlxXTUdSrqmDcetYt/dGIm+8uHY1MhWgahL1tgEdONghobw8mCm/KKIg4u4gLAMmfkQXUuanbtw8hA5Zr7uuOnuIOCQVUfpmWYDoh8JV6xmeAg/aCbr/iWvV5KJeA3q0dCU0maxtFNwsLhAK63ZIxzYnHqrsUyQrmKw2btV14g8kHsHpvjC/vWfpxyuRyCNxYJp8EdI+ubFIonVQvlxmr2jOi/My/qqQsys9ylhRY0GGE3Sgq8E9MyyC6I3CXmEamBXS7nPxoYiq3HompFFH9c/RVaSrIELs4kgJ/o+Bu4o3SbZLeyOK6jrSGsKm+shRIgH5CzQ9Keh2f5wuu/Bs9bj9pyRlYI00nEc2jaoFD0XPHTFPeZWNRHLhpVV2TbclBXuEuosMQWtXB9fADQ/FpvQ6zOoyRY7Pq3TM7ZD/fKcWbL1jpOLrZjfXV+ncXhyPiNnDcJZdeNTqcbPp36+TAl3vtZl/3IakoFfGkzaVAlxDEI0hjJWgc0Gz9hnrH1R/bqKctHnWJU0jig+aduAKISYSslKUWYaZCGUUW5FjKXlsUfS+W9miSXgGCNBQK11PHeXd+Iip1q+ZVwYSA5YkDwnN2ijybe4sBMPrCb07Ta6wx8lWXjHlF7chzQ8sqODcUJnfMaMvF4+FY0FirO9Hyw8RyJ32knJKpnJUE2wMBBieiN+Zj98HMkaDt5O8PIkGuP1b39DBipXnkA2T4wvDDXPRDiG1DId5kmP0G9T8Pi0NEtb2zBxRVGkIMsyqb/vK9y78Dp+tfkndsgfX98k+AQbIL1nSUmu2gnJahBoXN9fW4AxUUsdjoIXa3V7t3nvBMRtRFbv2YLXqQwktJfwBpFKTaNVxaBX3nMu1zX+Q6pG4IZhrmbL3ku3B9t7BvA6YCIjh4hlbJGpN97Qr7dwZyP9vuetzU0UNpksltZ2ttVdyMWV1M3i+aqbkCscloS4/wMvCIRC2Nusw8b4Xk2ZbLBg4MMcKD++BYKfCA9tt6C0eZrgG5aRy5uJPjXcNYRQbcDLhM+YOlA32nzc+LlNODl6euVBsHuMLy9xKQWZlRFGhRZ1Vfn+dCx6HZ7F6H5vXyGgp2++RFFhoKCxL0LOpIbEjvlK5aCTvWGzM9iPUZ2d/10LwMSNHuKjf631YWbJdDoKv7IEpygfLbGwsfUmXmueFwyOvO8/wz6+mid15AltzlmjOP3bSM4tP7/f7KKA8bCr9GezXRzhM0+O8XftP16a+PZMUOf1g/VxKL9jEgXIV3NUSK2YuGzXCNKsRn8bOnzTSA80Ixu2cMXYYHJNbB85DsbGNjc2XORCsH/I2Sa9HVf3mx6COHb1/GlV4x9wdePRYuQVTppGNIF6yopI43WqO04LRnSh3jLvqg9Lmjq5gzik0rTZZSUfOsFWVqGJHpOK2OQL6BE/UGpKMfdYmHe0f0xMwww0A4p1mSNjsGQ9/CtNkcyiq8NjYC6E+ipq85BRx8Qn3AyLgSJj7UwolV6QE6S0zEOH2zmGVk4HORvuef2favHU0hgFmvMTIv5s8UKn/1h8Ft8Jge0HSgp8iqdgraFCBUHMSAlZrHTSVbD6d3Ijm2ZkpB7yP2XkzFvdiD74wvXSJpH6TmQGk3IxMqoVxiI2AZ7TVA/NHKAeTw+2TcSAOeuLZoPo3ePfA7Zh+M7MvlVJwxuT+PQ4a6tu/f6H+JuKgkdbzFFEVU7ti66M49v3L4/w7vW1fTiTVKawVaZyl8nZ6qUurUWPHFuoDKKpm86I7TzP3dKQONmuIgcb88BL1ucjJh0axlT/GGBKT4boEIIcphwFlyfEi6jM4wfGT47tYXc6xHZrUHHOwtMZpGqUClQ5FGf9qdRbGh7cTeBBbcPlqUF94PG+g5bLBvZ01GsGFKFoNOk1RoEvAlPS9dEE3olBPXxNLiZ7PpkDAU5NYpNZF1HqOqtiiABSf7RBt6yDdI25GoWVZUMGV342jJGENqd2JcA9ixPk86594gu239rXlBE9awAQ3MtVCFesGKaeyKZSBh09UzGJ1B7054fLpMo2KO4ByUu6ikcgeRnIMjlS1jyhaVtQZSzk6dmWf2NsRsD56pE6EG7KQG8YxVD06Wm6eCABzZUlhwRI6DlWd0NpP0ZP5hqTYMu2jjlptdEP3EIU30tL/J1w+Bpx+zaA1732c5v2qTEgz4gdQSWkjdeEBEPkp8Ag8IDfKNZAvloW2TMxwsOv/GOmhQNsMeoQfCs6NPyCeTnZUoUefXtaUjeNWdxmV1GK6A1n1/gA1GIk+m2dYWcxQuvIFiuUIJvxxYzgJM3f28W2YjS+qTpZLk8XC93Xnv1xEI+5FS9N9SlwHoUrVAPiP6HhNYT5EHsCBkyv4/KQn3Ocm/XmhEUt5/irP2cS7FCq1Ya4gQOfqhoucoO88qhhvM+mHgIqikYXN3TKITV+VknGqw7+NwmE4nx/mRMemGqgGJ9z1z4jhzXIeZd7JHn0Uh7uM9PWmasYtRz7o+WbXtSI+fmmrC821jivKxV6+BdV5UzQg+Ffb89MhNXaXSWzmlUBtB8X77FhnIiTZhX6zh7/05kMpujXo/0pAd+JJfIBQ5jY5nYwVpwRa//ilD7uM6SGVqmTqa39fjzULrk+xnJ+pDOCT5gDESbiMCuClVEn8WSTDamTlc3NleOTxD1dP2nlgz4Pp/LeLY7p9hXJWU+zYMVdmh+TB5SgS/8SZGHc2FVVngOt5kxgSRKw3yDC8Ob5iXk6XTmdBuh7/6+A2ZRD9ny7rN+8G7D1nzoXEw7BPM+RdPIR6299xzm9iMXPhvTAenlv3thNeifmhgcwv1zHRx9OeAfI67+1doYSaWiLT8IiixdyE+7mJYT5VhYuQZGRxSQg588od+utgP13vCWcXZkfZX97znqG1DRXgJ6b1DsNzMRxoX7uVM8jq6mM9hptw4IQuoI57YsJpzpVGKM29E3kChjrptm3Ltp+t98kZ4ZAZ2+5WdNFWghQpJMZep18guZE7bbseWiZ3E63oVfIhFkkBxLTiNXk8fJ++RniihP3TSRltIuOkOPoufTm+ij9A36Nf2X7mEa5mQJLJdVs242xGZYmB3NzmAXsCvYzex+9jR7nX3Mvmd/swOXB6cQ8A8rG6sgqwSrPKsmy4rlzPJlHWXFsFJZeSwRq5xVw6pjtbMGWDfPDI5edUe6PykIozwS3jGmgXlSdEJzlNHW4zJJY9vbGYT2JlSzWEDjnXvuV6FGcbJ2hWOH5elj+iVZaIKVYg9nw5QP7VXM9bWfOFEJzXqmmPuacayh0FmVokW6P4AzU78901+DtNYUU/anzaZCg/vu7O/w9CtKcIdnUEbNEB0vXsNdgwPLaYx+AcWONhHYnKUmUM0Zhg0QIRKiKRvVbqqbDbnaYKu8qDzcGfvP7Ydxz+mp+coF9HrWz5hvdMB3d5pySB6lSTIvXc+0i8tc2QQgcf3sadBwwWT0KSY329/QNxKtbDEIs2UrliNWKPgoOZx2vGprnfpJJj7HJTk3QMwKT+GS23ChOhEc2zWvo5CgxbNvERoT9h0PZwYDAowbt4nag7s9+wM/jFyCVJUtZwoujSgm0Hwg4oX1ksY3dUELSkv41VXnxbyTdzHiFm3FJf8px8hrxopDp/fI0Qpx8FGGX1462GEOhTKV0xIH52FhS8mKoawHmxCczai0vO7NN8UNTLTNCxSwJQ271qqQv2uMx9g6XcoMFB4v8+lt2uap41HRGP2iFFr/5vEY7QLqxIQsmk104HYiJJZvUcZLlq/f+sVxdWwYyk7zd78lDOJ9EXLnHQr431bJKfz8x/QZZhJcLBnURvDquaM2aIR92ffrEAVH69HO/Ivb1SmV5sw0rX1wLRYmn8loC+2gTbDCknl1XDGY/Ou66/1va/SAe1+1UZntN3I0dXmSU+a87qYUUFUp3EYrbxnYEY8ey7u5YR3aF9jiJbkP4yZzo/Dc6+HtlqFV4bobHzRZUnwNb40Ve4lSuLIXGVlriLVKbYbLsaJ14pwv5XUF78+PBw7FCx5d7vNqcE17/MC08cJGKXzxhtF7offRm97z2Woi65hrn9gH97aVgq7qgIJquZv0oE9g7+RaORrOSTx1r3w7bUiaW6G6kIJwuvQCRqGA8zU718eHIPLnStErJRDn3lGESIpiNUemD8YZoBG810HKnLVxNj86Mn8b83yC7Muwe2Mv8ccISjGabRXPHR2N3X2np9IhXVn9DtSca0TyXiJzfL3tQlZmM9PvklY8BVRD0jIQo4yxwpNZdRcuQrWhgLA/3NvUki77l2FkvqvCK6WsxDO7J/EnHMzdt7JtUsRiIpyN9TNX6GI8/4xo/t6Eobp32Ua03cA2P3gYb9jUNqZYaJgxDGmDEAUp0Uj99VI083AHKsz5Hsst0QZqa/uUqaAcVRdK9D9ztokIthLzGlYONog7OQdexwpP4ekuHCO99tQvlcMyaa2xoAvURTkjTqA5ZT+ob16f5wubRlquBwxE4OCihMoGwBKcpiK0CxS8ZhbPc6lmZI8iNVhG0l5l7l2goMqe8/Rc0V+OV8DLZPOEGlHHJtwCBScpRc3a+E+L3s9XCwUV1bwWVTMgx9cuohICyElUd4WqPIdmB90NiZEUZmz1+aGdE+xSysoyjBT1UW3JvpqkP0kon1bYTy3k23kBUUMEMFKgazTmwvUMVZSHCbXbf9yQ0oap/CZSfFXvRpoBaBMpYlbQgci7OFooUL3yEl/iGksukHeDwmQTkB1LPU5EUOI6LoSRsCLD2f5Ls+o6+Z8jvVFhMjX5isEUOntA4fj8l5ib0ZAymodxaOx3gBoan4Pmh1C8CdSikqBWgKiqJKhLRg+xYsUSzqdLDUiFdUK/6h8HBXV24MCsuoKoFtg/i0Lh0Yv97o6t6nukpJ1rEMs+ImJNIrCtQa7DAK0BfTI10Eh8S9klv1imGTL8MuE0+u1tiENqCsZlfzAMhl94pwZQuNWTknJelTP14z1UlC6k+YiXqMg41PqdabahfjoeUx6KYuo+o/J9XyPG//J+vatjygKcXNA7ArcKQH+RqIGTarInV6p+x6DMlbkyV+bK3IfKhSJ4bULeQf9CHwA+GfcCQMP1n0Z+yKwKAGs4OOnHwxHVrJYaACVlP1k8pAb0RCTLF46VG38W1oILOT0hzATZFAYtFYXyWASBaYoqWNEq5yuXKvv/U8NfUVS8yiXKvrKVN73xzw298eQbY/S1J3qyL4y4/18Wbx6Wiv8TCPnxcfrpK3nputXvP23VfsO+n6gFXpJhGaaOZLYPnl2leZCyD7xSC167/AqRHyFgh/hxPMhuE3SPFd+7zH3mXMWvUqGLLXvKPWYNu9aZLnCSr71rULkUFiN8xgaV5tS7iFeGFg2eiKTN8v1yk2mtoAJaVByDUiSqKU3l25XpztyvlTI9ZMPDVtzoZcGfxGNOSSffJlsnnyNd5kEiODoSRkErGAaggqVAvxVVAUAnuJdH4NGZx6CDo/ME6p35QEqaZxDwcZ6DpErzWnw+Ch2KDrLnfnhClkmRIVv6jjO1OZlXwIIxQSknmRQGf1GhHXJtm8foNFQed55jOFmpmcMYyzrYeN5yUa5Qr8FDp1ZumvoBU1a4veIJ59nJlZdk8lDg4mxFagKba44a4JpFcfHKaYvSF+UiXpXTsk+V7j5eshy8oA+WOZhJWDM+5dWQGSFyhnM+d/U5o2YEiTmUeR2LQJyDKlfOc6PIku/iTpOmgsNU86YwdyiHitKa/ppPkZBnc/24IKwGIjmsKEBLSdgkTblDncYjabE4vhOHBzcCIe2ugwQZ+vyxkyU0gWsVtnTpmBVhOYvQZvRq8hheHWR1HKMl3329oDTuKa7YqVaLLtfTyb3atfNqTupUQSQt2hMOt7SojAj0veIe1ZqO+3J9gzpSzWNL0FQgmaW7ybpFLczywiw8VVPmkllTO+PR+bkPCgbvFlkIvAbCLNPyOG1CFEZO2mY+kW8ZNRElcpHmVi5HzPLlYFwWSAaaiMPNA8NkPFGYVQjMa/Cwow2zIsvyFdlCl6F7GbkP5cncybLxCOZFT5Z5ZOTZHOnKE1wUAQ2NCJws9tAxMl0V6QH9e1AssnOH5PSWuQOgtwrwiXgXyFXBO1pT4DY/6/aLdnuM6mRTz6UCKvlluJ5THR34Bcg41cSEQ1q5Ra9u9ubgU+nOcK5eOUe1RQMMX8hfWeF2tKw2HjUJlX50tstNy6bXag0rDWjzk5IQtDkgsPazVViLTd9rMWVEo0Fd2U1NECu/I9HdAA==)",{weight:"100 900"});document.fonts.add(ff);
  ff.load().then(()=>{if(typeof st!=="undefined"&&st.kana&&st.kana!=="off"){K3.dirty=true;render.lastKana=null;render()}}).catch(()=>{})}catch(e){}})();
const ico=(n,c)=>`<svg class="ico${c?" "+c:""}" aria-hidden="true"><use href="#i-${n}"/></svg>`; // iconos del sprite (Lucide) de index.html
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function hex6(h){let c=String(h||"#000").replace("#","");if(c.length===3)c=c.split("").map(x=>x+x).join("");return /^[0-9a-f]{6}$/i.test(c)?c:"000000"}
function shade(h,p){const c=hex6(h);const v=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16));
  return "#"+v.map(x=>Math.round(p<0?x*(1+p):x+(255-x)*p)).map(x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,"0")).join("")}
function lum(h){const c=hex6(h);const [r,g,b]=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255);return .2126*r+.7152*g+.0722*b}
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),1900)}

/* ============ datos ============ */
const SIZES={"100":{l:"100% (Full size)",c:"100%"},"tkl":{l:"TKL (80%)",c:"TKL"},"75":{l:"75%",c:"75%"},"65":{l:"65%",c:"65%"},"60":{l:"60%",c:"60%"},"40":{l:"40%",c:"40%"},"65k":{l:"65% con rueda",c:"65% + rueda"},"75k":{l:"75% con rueda",c:"75% + rueda"},"tklk":{l:"TKL con rueda",c:"TKL + rueda"},"75s":{l:"75% con pantalla y rueda",c:"75% + pantalla"},"98s":{l:"98% con pantalla y rueda",c:"98% + pantalla"},"98k":{l:"96/98% con rueda",c:"96% + rueda"}};
const keyCount=keys=>keys.filter(k=>!k.dev).length;
const MATERIALS={
  alu:{n:"Aluminio anodizado",gloss:.9},
  ecoat:{n:"Aluminio E-coat (mate)",gloss:.35},
  pc:{n:"Policarbonato translúcido",gloss:.7,translucent:true},
  acr:{n:"Acrílico transparente",gloss:.9,translucent:true},
  abs:{n:"Plástico ABS",gloss:.45},
  wood:{n:"Madera",gloss:.4,wood:true},
  brass:{n:"Latón / acero pulido",gloss:1.2}
};
const CASE_COLORS=[["Negro","#1e1f22"],["Gris espacial","#4a4d52"],["Plata","#c5c8cc"],["Blanco","#ececec"],["Beige retro","#e4dcc8"],["Azul marino","#1f2f4f"],["Azul","#2f6fd6"],["Celeste","#8fc1e3"],["Menta","#a5dcc6"],["Verde bosque","#2f4a3a"],["Rojo","#b8282f"],["Naranja","#e86a1f"],["Amarillo","#f2c230"],["Rosa","#e9a9bd"],["Morado","#5b3d8a"],["Nogal","#6b4a32"]];
const THEMES=[
  ["Carbón",{alpha:"#2b2d31",alphaLeg:"#e8e8e8",mod:"#1c1d20",modLeg:"#e8e8e8",accent:"#ff6b2c",accentLeg:"#1c1d20"}],
  ["Retro beige",{alpha:"#ebe4d2",alphaLeg:"#3a3530",mod:"#b9b3a6",modLeg:"#3a3530",accent:"#c0392b",accentLeg:"#f4efe3"}],
  ["Blanco y negro",{alpha:"#f2f2f2",alphaLeg:"#111111",mod:"#222222",modLeg:"#f2f2f2",accent:"#222222",accentLeg:"#f2f2f2"}],
  ["Menta",{alpha:"#e6f2ec",alphaLeg:"#2f4f45",mod:"#9dd4bf",modLeg:"#2f4f45",accent:"#2f4f45",accentLeg:"#e6f2ec"}],
  ["Sakura",{alpha:"#fbe9ef",alphaLeg:"#7a3b52",mod:"#f3b7c9",modLeg:"#7a3b52",accent:"#d94f7c",accentLeg:"#ffffff"}],
  ["Océano",{alpha:"#1d3557",alphaLeg:"#f1faee",mod:"#457b9d",modLeg:"#f1faee",accent:"#e63946",accentLeg:"#f1faee"}],
  ["Lava",{alpha:"#1a1a1a",alphaLeg:"#ff5a1f",mod:"#2a2a2a",modLeg:"#ff5a1f",accent:"#ff5a1f",accentLeg:"#1a1a1a"}],
  ["Matcha",{alpha:"#e4e6c9",alphaLeg:"#4b5320",mod:"#8a9a5b",modLeg:"#f3f2e6",accent:"#4b5320",accentLeg:"#e4e6c9"}],
  ["Lavanda",{alpha:"#ece6f7",alphaLeg:"#4b3f72",mod:"#b9a8e0",modLeg:"#4b3f72",accent:"#6a4fb3",accentLeg:"#ffffff"}],
  ["Miami",{alpha:"#f7f7f7",alphaLeg:"#2bb5c7",mod:"#2bb5c7",modLeg:"#ffffff",accent:"#ff5fa2",accentLeg:"#ffffff"}],
  ["Atardecer",{alpha:"#f4d9b8",alphaLeg:"#5b2c1f",mod:"#e07a3f",modLeg:"#ffffff",accent:"#5b2c1f",accentLeg:"#f4d9b8"}],
  ["Granito",{alpha:"#d9d9d9",alphaLeg:"#222222",mod:"#8c8c8c",modLeg:"#ffffff",accent:"#3b3b3b",accentLeg:"#ffffff"}]
];
const GMK=[
  ["Olivia Light",{alpha:"#efe8e5",alphaLeg:"#1d1d1d",mod:"#e7b9bd",modLeg:"#1d1d1d",accent:"#e7b9bd",accentLeg:"#1d1d1d"}],
  ["Olivia Dark",{alpha:"#1f1f1f",alphaLeg:"#e7b9bd",mod:"#2a2a2a",modLeg:"#e7b9bd",accent:"#e7b9bd",accentLeg:"#1f1f1f"}],
  ["Botanical",{alpha:"#e9e4d4",alphaLeg:"#4f6b5a",mod:"#6f8f7a",modLeg:"#e9e4d4",accent:"#3e5a49",accentLeg:"#e9e4d4"}],
  ["Laser",{alpha:"#2b1d4a",alphaLeg:"#ff4fa3",mod:"#3a2766",modLeg:"#3fd4e6",accent:"#ff4fa3",accentLeg:"#2b1d4a"}],
  ["8008",{alpha:"#4a5160",alphaLeg:"#e7b6c0",mod:"#2f3440",modLeg:"#e7b6c0",accent:"#e7b6c0",accentLeg:"#2f3440"}],
  ["9009",{alpha:"#e8e2d2",alphaLeg:"#333333",mod:"#bdb5a3",modLeg:"#333333",accent:"#9fc9b3",accentLeg:"#333333"}],
  ["Bento",{alpha:"#f2efe9",alphaLeg:"#24314d",mod:"#24314d",modLeg:"#f2efe9",accent:"#e05a62",accentLeg:"#f2efe9"}],
  ["Red Samurai",{alpha:"#b32b2b",alphaLeg:"#d9b55a",mod:"#2b2b2b",modLeg:"#d9b55a",accent:"#d9b55a",accentLeg:"#2b2b2b"}],
  ["Night Sakura",{alpha:"#3a3b41",alphaLeg:"#ece8e8",mod:"#3a3b41",modLeg:"#ece8e8",accent:"#e2a3ae",accentLeg:"#3a3b41"},
    {accEsc:false,accEnter:false,accArrows:true,spaceColor:"accent",profile:"cherry",keyOv:{bksp:{cap:"#3a3b41",leg:"#ece8e8",art:"p_fuji"},enter:{cap:"#3a3b41",leg:"#ece8e8",art:"p_branch"},kpenter:{cap:"#e2a3ae",leg:"#3a3b41"}}}],
  ["Blue Samurai",{alpha:"#2c4a73",alphaLeg:"#e9e3d5",mod:"#1f2d42",modLeg:"#e9e3d5",accent:"#b8352b",accentLeg:"#e9e3d5"}],
  ["Dracula",{alpha:"#282a36",alphaLeg:"#f8f8f2",mod:"#44475a",modLeg:"#bd93f9",accent:"#ff79c6",accentLeg:"#282a36"}],
  ["WoB",{alpha:"#1e1e1e",alphaLeg:"#f0f0f0",mod:"#1e1e1e",modLeg:"#f0f0f0",accent:"#1e1e1e",accentLeg:"#f0f0f0"}],
  ["BoW",{alpha:"#f2f2f2",alphaLeg:"#111111",mod:"#f2f2f2",modLeg:"#111111",accent:"#f2f2f2",accentLeg:"#111111"}],
  ["Godspeed",{alpha:"#f2ead8",alphaLeg:"#4a6fa5",mod:"#b6c9e2",modLeg:"#2e3f5c",accent:"#f0c45a",accentLeg:"#2e3f5c"}],
  ["Mizu",{alpha:"#eef3f6",alphaLeg:"#2e5e85",mod:"#a9c7dd",modLeg:"#2e5e85",accent:"#2e5e85",accentLeg:"#eef3f6"}],
  ["Taro",{alpha:"#e3dde6",alphaLeg:"#3a2d4a",mod:"#6b5b80",modLeg:"#f0ecf3",accent:"#ad7fbf",accentLeg:"#ffffff"}],
  ["Nautilus",{alpha:"#1f2b46",alphaLeg:"#f6b33d",mod:"#2c3e63",modLeg:"#6fc6d9",accent:"#f6b33d",accentLeg:"#1f2b46"}],
  ["Hennessey",{alpha:"#2f2723",alphaLeg:"#e3a24a",mod:"#3d332d",modLeg:"#e3a24a",accent:"#e3a24a",accentLeg:"#2f2723"}],
  ["Striker",{alpha:"#f2f2f2",alphaLeg:"#1d3c7a",mod:"#1d3c7a",modLeg:"#f2f2f2",accent:"#e0b23b",accentLeg:"#1d3c7a"}],
  ["Metropolis",{alpha:"#e9e9e9",alphaLeg:"#222222",mod:"#555555",modLeg:"#f2f2f2",accent:"#c0392b",accentLeg:"#f2f2f2"}],
  ["Shoko",{alpha:"#e7d5b8",alphaLeg:"#6b4630",mod:"#6b4630",modLeg:"#e7d5b8",accent:"#c96b6b",accentLeg:"#ffffff"}],
  ["Café",{alpha:"#e8dcc8",alphaLeg:"#5a3e2b",mod:"#8c6a4f",modLeg:"#f2eadb",accent:"#5a3e2b",accentLeg:"#e8dcc8"}],
  ["Pulse",{alpha:"#1f1f1f",alphaLeg:"#f2f2f2",mod:"#2a2a2a",modLeg:"#ff8a1f",accent:"#ff8a1f",accentLeg:"#1f1f1f"}],
  ["Arctic",{alpha:"#f4f7f9",alphaLeg:"#6f8aa0",mod:"#d5e1ea",modLeg:"#4c6a82",accent:"#8fb3cf",accentLeg:"#ffffff"}],
  ["Jamon",{alpha:"#f3ead9",alphaLeg:"#7a2e2e",mod:"#7a2e2e",modLeg:"#f3ead9",accent:"#d9a441",accentLeg:"#3a1a1a"}]
].map(([n,t,x])=>x?["GMK "+n,t,x]:["GMK "+n,t]);
let myPacks=store.get("keeblab-packs",[]);
const PROF3={ // medidas reales aproximadas (mm) por fila: [F, R1, R2, R3, R4, inferior]; ix/ib/fr en u
  cherry:{n:"Cherry",d:"Bajo y esculpido, dish cilíndrico",ix:.13,ib:.1,fr:.2,rb:.06,rt:.07,dish:.6,cyl:true,h:[9.4,9.4,7.9,7.6,8.6,8.6],tl:[9,9,5,0,-6,-6]},
  oem:{n:"OEM",d:"El típico de teclado de serie, algo más alto que Cherry",ix:.13,ib:.08,fr:.24,rb:.06,rt:.06,dish:.5,cyl:true,h:[11.9,11.9,10.1,9.6,10.6,10.6],tl:[10,10,6,1,-6,-6]},
  sa:{n:"SA",d:"Muy alto y esculpido, dish esférico, look retro",ix:.17,ib:.17,fr:.17,rb:.07,rt:.14,dish:1.3,cyl:false,h:[16.5,16.5,13.4,12.9,13.4,13.4],tl:[13,13,7,0,-7,-7]},
  mt3:{n:"MT3",d:"Alto con dish esférico muy profundo",ix:.17,ib:.12,fr:.22,rb:.07,rt:.11,dish:1.8,cyl:false,h:[14,14,12,11,12,12],tl:[12,12,6,0,-7,-7]},
  kat:{n:"KAT",d:"Altura media, esculpido suave y dish esférico",ix:.15,ib:.11,fr:.2,rb:.06,rt:.09,dish:.9,cyl:false,h:[12.4,12.4,10.4,9.9,10.8,10.8],tl:[11,10,5,0,-6,-6]},
  xda:{n:"XDA",d:"Plano (todas las filas iguales), superficie grande",ix:.08,ib:.08,fr:.08,rb:.06,rt:.1,dish:.8,cyl:false,h:[9.1,9.1,9.1,9.1,9.1,9.1],tl:[0,0,0,0,0,0]},
  osa:{n:"OSA",d:"El de Keychron: altura media entre OEM y SA, dish esférico (aprox.)",ix:.15,ib:.12,fr:.2,rb:.06,rt:.1,dish:1,cyl:false,h:[12.4,12.4,10.9,10.4,11.2,11.2],tl:[11,10,5,0,-6,-6]},
  ksa:{n:"KSA",d:"Keychron esférico inclinado: alto tipo SA pero algo más bajo (aprox.)",ix:.16,ib:.15,fr:.17,rb:.07,rt:.13,dish:1.2,cyl:false,h:[14.2,14.2,12.2,11.6,12.4,12.4],tl:[12,11,6,0,-6,-6]},
  mda:{n:"MDA",d:"Medio-alto con dish esférico, típico de Epomaker (aprox.)",ix:.17,ib:.13,fr:.2,rb:.07,rt:.11,dish:1.1,cyl:false,h:[12.6,12.6,10.9,10.2,11.2,11.2],tl:[11,10,5,0,-6,-6]},
  moa:{n:"MOA",d:"Redondeado tipo champiñón, altura media y casi igual en todas las filas (muy de AliExpress)",ix:.16,ib:.15,fr:.15,rb:.1,rt:.2,dish:1,cyl:false,h:[10.6,10.6,10.4,10.2,10.4,10.4],tl:[3,2,1,0,-1,-1]},
  dsa:{n:"DSA",d:"Plano y bajito, superficie pequeña",ix:.17,ib:.17,fr:.17,rb:.06,rt:.07,dish:1.1,cyl:false,h:[7.6,7.6,7.6,7.6,7.6,7.6],tl:[0,0,0,0,0,0]}
};
/* artisans: capas [path SVG en caja 100x100, color, opacidad] */
const AP={
  c:(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`,
  e:(x,y,rx,ry,rot=0)=>{let d="";for(let i=0;i<36;i++){const t=i/36*Math.PI*2,a=rot*Math.PI/180,px=Math.cos(t)*rx,py=Math.sin(t)*ry;d+=(i?"L":"M")+(x+px*Math.cos(a)-py*Math.sin(a)).toFixed(1)+" "+(y+px*Math.sin(a)+py*Math.cos(a)).toFixed(1)}return d+"Z"},
  heart:(cx,cy,s)=>{let d="";for(let i=0;i<48;i++){const t=i/48*Math.PI*2,x=16*Math.pow(Math.sin(t),3),y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));d+=(i?"L":"M")+(cx+x*s).toFixed(1)+" "+(cy+y*s-2*s).toFixed(1)}return d+"Z"},
  star:(cx,cy,R,r,n=5)=>{let d="";for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,q=i%2?r:R;d+=(i?"L":"M")+(cx+Math.cos(a)*q).toFixed(1)+" "+(cy+Math.sin(a)*q).toFixed(1)}return d+"Z"}
};
const mirrorX=(d,W=100)=>{let i=0;return d.replace(/([MLCQTSHVAZmlcqtshvaz])|(-?\d*\.?\d+)/g,(m,cmd,num)=>{if(cmd){i=0;return cmd}const v=+num;const out=(i%2===0)?(W-v):v;i++;return String(+out.toFixed(2))})};
const WING_ANGEL="M47 54C40 36 26 22 6 18C10 24 8 28 3 31C11 34 10 38 4 42C12 44 11 48 6 52C14 53 14 57 10 61C20 61 32 62 47 62Z";
const WING_ANGEL_F="M44 56C36 44 26 36 14 32M44 58C34 52 24 48 12 46";
const WING_BAT="M47 50C39 36 26 30 6 30C10 36 10 42 6 48C14 46 18 50 16 58C24 54 30 56 32 64C36 58 41 56 47 58Z";
const WING_DRAGON="M47 52L42 22C32 22 18 28 4 40C10 42 12 46 10 52C16 50 21 54 19 60C27 56 33 58 35 64C39 58 43 57 47 59Z";
const WING_DRAGON_R="M42 24L12 48M42 26L20 56M42 28L33 62";
const ARTISANS=[
  {id:"heart",n:"Corazón",base:"#f8d9e3",L:[[AP.heart(50,52,2.4),"#e3365f"],[AP.e(36,36,7,4.5,-35),"#ffffff",.7]]},
  {id:"hearts",n:"Corazones",base:"#2a1830",L:[[AP.heart(36,40,1.35),"#ff6fa6"],[AP.heart(64,62,1.55),"#b98cff"],[AP.heart(33,74,.8),"#ffd1e3"]]},
  {id:"skull",n:"Calavera gótica",base:"#141215",L:[["M50 13C28 13 16 29 18 49C19 59 26 63 30 65L30 79C30 84 34 86 38 86L62 86C66 86 70 84 70 79L70 65C74 63 81 59 82 49C84 29 72 13 50 13Z","#ece4d6"],[AP.c(37,47,8.5),"#141215"],[AP.c(63,47,8.5),"#141215"],["M50 57L44 68H56Z","#141215"],["M40 75h4v11h-4ZM48 75h4v11h-4ZM56 75h4v11h-4Z","#141215"],[AP.c(37,47,2.5),"#9d5cff"],[AP.c(63,47,2.5),"#9d5cff"]]},
  {id:"bat",n:"Murciélago",base:"#3b1f4d",L:[["M50 40C47 31 44 31 42 37C36 30 23 28 10 37C19 41 21 49 19 58C26 53 32 55 36 62C40 55 46 55 50 64C54 55 60 55 64 62C68 55 74 53 81 58C79 49 81 41 90 37C77 28 64 30 58 37C56 31 53 31 50 40Z","#0e0c12"],[AP.c(46,44,2),"#ff3a5c"],[AP.c(54,44,2),"#ff3a5c"]]},
  {id:"moon",n:"Luna gótica",base:"#1b1640",L:[["M60 12A38 38 0 1 0 88 66A30 30 0 1 1 60 12Z","#f3e6a8"],[AP.star(78,26,7,3),"#ffffff"],[AP.star(70,82,4,1.8),"#d9c8ff"]]},
  {id:"cross",n:"Cruz",base:"#120d14",L:[["M43 8h14v22h22v14h-22v48h-14v-48h-22v-14h22Z","#c9b8ea"],[AP.c(50,37,9),"#7a3fd1"],[AP.c(50,37,4),"#e9ddff"]]},
  {id:"rose",n:"Rosa",base:"#151013",L:[["M22 80C28 66 40 64 46 70C40 78 30 82 22 80Z","#3f7d3b"],["M78 82C72 70 62 68 56 72C62 80 70 84 78 82Z","#3f7d3b"],[AP.c(50,46,30),"#8e1830"],[AP.e(48,44,22,19,-15),"#b8243f"],[AP.e(51,45,14,12,20),"#d63452"],[AP.c(50,44,6),"#ef5872"]]},
  {id:"cat",n:"Gatito",base:"#fff0dc",L:[["M20 42L24 14L42 30C47 28 53 28 58 30L76 14L80 42C86 52 84 71 69 79C59 85 41 85 31 79C16 71 14 52 20 42Z","#f39b4a"],["M27 22L38 33L28 38Z","#ffb9a0"],["M73 22L62 33L72 38Z","#ffb9a0"],[AP.c(38,53,5),"#2a1a10"],[AP.c(62,53,5),"#2a1a10"],[AP.c(39.5,51,1.6),"#ffffff"],[AP.c(63.5,51,1.6),"#ffffff"],[AP.e(30,64,6,4),"#ff9fb4"],[AP.e(70,64,6,4),"#ff9fb4"],["M46 61h8l-4 5Z","#7a3a2a"]]},
  {id:"slime",n:"Slime",base:"#dff7f1",L:[["M12 78C12 52 28 26 50 26C72 26 88 52 88 78C88 84 82 86 76 86L24 86C18 86 12 84 12 78Z","#36cfac"],[AP.e(35,45,7,5,-30),"#ffffff",.75],[AP.c(40,62,4.5),"#16372f"],[AP.c(60,62,4.5),"#16372f"],["M45 72Q50 77 55 72","#16372f"]]},
  {id:"ghost",n:"Fantasmita",base:"#2b2242",L:[["M22 86L22 46C22 27 35 14 50 14C65 14 78 27 78 46L78 86L69 77L60 86L50 77L40 86L31 77Z","#f7f3ff"],[AP.e(41,46,5,7),"#2b2242"],[AP.e(59,46,5,7),"#2b2242"],[AP.e(33,58,5,3),"#ffb8d2"],[AP.e(67,58,5,3),"#ffb8d2"]]},
  {id:"star",n:"Estrella",base:"#1d2858",L:[[AP.star(50,52,40,17),"#ffcf33"],[AP.star(50,52,22,9.5),"#ffe58a"]]},
  {id:"shroom",n:"Seta",base:"#f5efe3",L:[["M38 54h24v24c0 8-24 8-24 0Z","#f1e2c7"],["M10 58C10 32 28 16 50 16C72 16 90 32 90 58Z","#d6322a"],[AP.c(34,34,6),"#ffffff"],[AP.c(58,28,7),"#ffffff"],[AP.c(72,46,5),"#ffffff"],[AP.c(26,50,4),"#ffffff"]]},
  {id:"sakura",n:"Sakura",base:"#fff1f5",L:[...[0,72,144,216,288].map(a=>[AP.e(50+Math.cos((a-90)*Math.PI/180)*21,50+Math.sin((a-90)*Math.PI/180)*21,13,19,a),"#f7a3c0"]),[AP.c(50,50,9),"#e0587f"],[AP.c(50,50,4),"#ffe08a"]]},
  {id:"bolt",n:"Rayo",base:"#1d1f27",L:[["M57 6L20 56H46L39 94L80 40H54Z","#ffd400"],["M55 12L27 52H44L52 22Z","#fff3a6",.7]]},
  {id:"angel",n:"Ángel",base:"#eaf1ff",L:[[WING_ANGEL+mirrorX(WING_ANGEL),"#ffffff"],["M40 18a10 4 0 1 0 20 0a10 4 0 1 0 -20 0ZM43 18a7 2.4 0 1 0 14 0a7 2.4 0 1 0 -14 0Z","#f2c94c"],[AP.heart(50,58,1.05),"#ff8fb1"],[WING_ANGEL_F+mirrorX(WING_ANGEL_F),"#c9d6ec"]]},
  {id:"demon",n:"Demonio",base:"#170a0e",L:[[WING_BAT+mirrorX(WING_BAT),"#9e1230"],["M40 40L34 22L45 34ZM60 40L66 22L55 34Z","#e8dccd"],[AP.heart(50,56,1.2),"#d81e3c"],["M56 66C64 74 70 72 74 80L78 76L76 84L70 82L74 80C68 76 62 76 54 68Z","#d81e3c"]]},
  {id:"fairy",n:"Hada",base:"#f4ecff",L:[[AP.e(30,36,16,11,-25)+AP.e(70,36,16,11,25),"#bfe6ff"],[AP.e(33,60,10,7,25)+AP.e(67,60,10,7,-25),"#ffc6ea"],[AP.e(50,52,4,16),"#b47ae6"],[AP.star(50,26,7,3),"#ffd84a"],[AP.star(22,74,4,1.6)+AP.star(80,76,3.5,1.4)+AP.star(84,22,3,1.2),"#ffffff"]]},
  {id:"dragon",n:"Dragón",base:"#11221a",L:[[WING_DRAGON+mirrorX(WING_DRAGON),"#2f7d4f"],["M44 66C42 52 44 40 50 32C56 40 58 52 56 66C54 74 46 74 44 66Z","#1d5a37"],["M46 42L50 34L54 42Z","#c9e86a"],[WING_DRAGON_R+mirrorX(WING_DRAGON_R),"#163f28"],[AP.e(50,46,2.2,3.4),"#ffd23f"]]},
  {id:"paw",n:"Patita",base:"#ffd9e6",L:[["M50 50C65 50 77 63 75 76C73 87 61 85 50 85C39 85 27 87 25 76C23 63 35 50 50 50Z","#6b4a5a"],[AP.e(26,40,8,10,-15),"#6b4a5a"],[AP.e(41,25,8,10,-5),"#6b4a5a"],[AP.e(59,25,8,10,5),"#6b4a5a"],[AP.e(74,40,8,10,15),"#6b4a5a"]]}
];
/* artisans largos (barra espaciadora, shifts, Enter...): caja vb=[ancho,alto] */
const flower=(cx,cy,r)=>[0,72,144,216,288].map(a=>AP.e(cx+Math.cos((a-90)*Math.PI/180)*r*.95,cy+Math.sin((a-90)*Math.PI/180)*r*.95,r*.62,r*.9,a)).join("");
const BLOSSOMS=[[262,24,9],[300,40,8],[236,40,7],[356,30,9],[418,32,10],[452,18,8],[492,34,9],[530,18,8],[566,30,7],[150,52,8],[110,60,7],[188,46,6],[330,52,6],[470,48,6]];
const WIDE_ARTS=[
  {id:"katana",n:"Katana",base:"#17151b",vb:[600,100],L:[
    ["M168 45L560 37Q586 36 594 44Q582 51 560 53L168 57Z","#d7dce2"],
    ["M196 53Q380 47 560 50L561 53L196 57Z","#f6f9fc"],
    ["M156 41h14v20h-14Z","#c9a24a"],
    [AP.e(150,51,7,23),"#8a6d2f"],
    ["M30 43L144 43L144 59L30 59Q20 51 30 43Z","#1b1b1f"],
    [[40,56,72,88,104,120].map(x=>`M${x} 51l7-7l7 7l-7 7Z`).join(""),"#8e2433"],
    [AP.e(25,51,6,9),"#c9a24a"]]},
  {id:"sakuratree",n:"Rama de sakura",base:"#fdf0f3",vb:[600,100],L:[
    ["M0 82C80 72 140 62 220 64C300 66 340 50 420 46C480 43 540 32 600 24L600 32C540 40 482 52 422 56C342 60 302 76 222 74C142 72 82 82 0 94Z","#5a3a2e"],
    ["M222 66C240 50 252 38 266 24L271 27C258 41 248 54 232 70ZM418 48C430 36 446 26 462 18L465 23C450 31 436 40 424 52ZM120 72C112 62 104 56 94 52L97 48C108 52 118 58 126 68Z","#5a3a2e"],
    [BLOSSOMS.map(([x,y,r])=>flower(x,y,r)).join(""),"#f6a8c2"],
    [BLOSSOMS.map(([x,y,r])=>AP.c(x,y,r*.32)).join(""),"#e05d86"],
    [[[60,30,4,2.5,30],[200,88,4,2.5,-20],[380,84,3.5,2.2,50],[580,70,3.5,2.2,10]].map(a=>AP.e(...a)).join(""),"#f9c5d6"]]},
  {id:"wave",n:"Ola japonesa",base:"#f2e8d5",vb:[600,100],L:[
    ["M0 100V62Q50 26 100 62T200 62T300 62T400 62T500 62T600 62V100Z","#1f4e79"],
    ["M0 100V78Q50 50 100 78T200 78T300 78T400 78T500 78T600 78V100Z","#3f7cac"],
    [[50,150,250,350,450,550].map(x=>AP.c(x,46,6)+AP.c(x-12,50,4)+AP.c(x+12,50,4)).join(""),"#ffffff"],
    [AP.c(520,24,14),"#d9433a"]]},
  {id:"moonmount",n:"Luna y montañas",base:"#1a1638",vb:[600,100],L:[
    [AP.c(470,32,20),"#f3e6a8"],
    ["M0 100V70L60 40L110 66L170 28L240 72L300 44L360 74L430 50L500 78L560 54L600 70V100Z","#3a2f6a"],
    ["M0 100V84L80 64L150 86L230 60L320 88L400 66L480 90L560 72L600 84V100Z","#120f24"],
    [[[80,16],[150,24],[220,12],[320,20],[380,10],[560,18]].map(([x,y])=>AP.star(x,y,4,1.6)).join(""),"#ffffff"]]},
  {id:"neon",n:"Ciudad neón",base:"#0d0a1a",vb:[600,100],L:[
    ["M0 100V64h40V40h30v24h26V30h34v34h22V50h40V22h28v42h30V44h36v20h24V34h34v30h28V48h36v16h30V26h32v38h28V54h40v46Z","#231a44"],
    [[60,180,300,420,540].map(x=>`M${x} 46h6v4h-6ZM${x+14} 56h6v4h-6Z`).join(""),"#ffd36b"],
    ["M0 70h600v3H0Z","#ff3fb4"],
    ["M0 80h600v2H0Z","#2fe6ff"]]},
  {id:"angelwings",n:"Alas de ángel",base:"#eaf1ff",vb:[600,100],L:[
    ["M296 60C250 26 170 6 70 14C86 22 80 28 60 34C96 38 92 44 64 52C100 56 96 62 70 70C120 72 200 74 296 70Z"+mirrorX("M296 60C250 26 170 6 70 14C86 22 80 28 60 34C96 38 92 44 64 52C100 56 96 62 70 70C120 72 200 74 296 70Z",600),"#ffffff"],
    ["M278 40a22 6 0 1 0 44 0a22 6 0 1 0 -44 0ZM284 40a16 3.6 0 1 0 32 0a16 3.6 0 1 0 -32 0Z","#f2c94c"],
    [AP.heart(300,64,1.1),"#ff8fb1"]]},
  {id:"dragonwings",n:"Alas de dragón",base:"#11221a",vb:[600,100],L:[
    ["M296 56L270 10C220 10 140 24 60 54C90 58 96 64 90 74C120 70 140 76 134 86C170 78 200 82 210 92C230 80 262 78 296 80Z"+mirrorX("M296 56L270 10C220 10 140 24 60 54C90 58 96 64 90 74C120 70 140 76 134 86C170 78 200 82 210 92C230 80 262 78 296 80Z",600),"#2f7d4f"],
    ["M284 84C280 60 286 36 300 22C314 36 320 60 316 84Z","#1d5a37"],
    [AP.e(300,46,3,5),"#ffd23f"]]},
  {id:"bamboo",n:"Bambú",base:"#eef4e4",vb:[250,100],L:[
    ["M8 40H242V56H8Z","#5f9e4a"],
    ["M68 38h5v20h-5ZM138 38h5v20h-5ZM198 38h5v20h-5Z","#3f7a33"],
    [AP.e(100,26,18,6,-25)+AP.e(170,24,16,5,20)+AP.e(60,72,18,6,25)+AP.e(214,72,16,5,-20),"#6fb35a"]]},
  {id:"koi",n:"Koi",base:"#1d3d5c",vb:[250,100],L:[
    ["M58 50C88 30 150 32 180 50C150 68 88 70 58 50Z","#f7f3ea"],
    ["M180 50L216 30Q204 50 216 70Z","#f26a1b"],
    [AP.e(100,46,16,9,-10)+AP.e(140,54,12,7,15)+AP.e(120,34,8,5,0),"#f26a1b"],
    [AP.c(72,47,3),"#151515"]]}
];
/* dibujos impresos en la propia keycap (no son artisans de resina): se ven planos en 2D y 3D */
const PK="#e9a3b2";
const PRINT_ARTS=[
  {id:"p_fuji",n:"Monte Fuji (impreso)",base:"#3a3b41",print:1,vb:[200,100],L:[
    ["M14 80L74 30Q100 14 126 30L186 80",PK],
    ["M64 39L76 47L86 39L94 48L104 39L114 48L124 39L136 47",PK],
    ["M8 84H192",PK],["M150 22a9 9 0 1 0 0.1 0Z",PK]]},
  {id:"p_branch",n:"Rama de sakura (impresa)",base:"#3a3b41",print:1,vb:[200,100],L:[
    ["M8 74C50 66 92 48 132 42C156 38 176 30 194 22",PK],["M92 50C102 36 112 28 124 22",PK],
    [[[46,60,9],[86,42,10],[122,24,8],[150,40,9],[184,22,7]].map(([x,y,r])=>flower(x,y,r)).join(""),PK],
    [[[46,60,9],[86,42,10],[122,24,8],[150,40,9],[184,22,7]].map(([x,y,r])=>AP.c(x,y,r*.3)).join(""),"#3a3b41"]]},
  {id:"p_sakura",n:"Flor de sakura (impresa)",base:"#3a3b41",print:1,L:[[flower(50,50,26),PK],[AP.c(50,50,7),"#3a3b41"]]},
  {id:"p_torii",n:"Torii (impreso)",base:"#3a3b41",print:1,L:[["M14 26Q50 18 86 26L84 34Q50 27 16 34Z",PK],["M22 40H78V46H22Z",PK],["M30 30H38V84H30ZM62 30H70V84H62Z",PK]]}
];
ARTISANS.push(...WIDE_ARTS,...PRINT_ARTS);
const ART_IDS=new Set(ARTISANS.map(a=>a.id));
let myArt=store.get("keeblab-artimgs",[]);
function artById(id){if(!id)return null;if(id.startsWith("img:")){const m=myArt.find(a=>"img:"+a.id===id);return m?{id,n:m.name||"Tu artisan",base:"#1a1a1d",img:m.data}:null}return ARTISANS.find(a=>a.id===id)||null}
function artThumb(a){if(a.img)return `<img src="${a.img}" alt="">`;const [vw,vh]=a.vb||[100,100];return `<svg viewBox="${a.vb?`-10 -10 ${vw+20} ${vh+20}`:"0 0 100 100"}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style="background:${a.base}">${a.vb?"":`<rect width="100" height="100" rx="16" fill="${a.base}"/>`}${a.L.map(([d,c,o])=>!/Z/i.test(d)?`<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`:`<path d="${d}" fill="${c}" fill-rule="evenodd"${o?` opacity="${o}"`:""}/>`).join("")}</svg>`}
const PROFILES={};for(const k in PROF3){const q=PROF3[k];PROFILES[k]={n:q.n,l:q.ix*54,r:q.ix*54,t:q.ib*54,b:q.fr*54,ro:q.rb*54,ri:q.rt*54,cyl:q.cyl}}
const BGS=[["Morado noche","#1f1633","#0b0910"],["Grafito","#202226","#121315"],["Estudio claro","#f1f0ec","#d9d7d1","studio"],["Escritorio madera","#7a5538","#4a3220","wood"],["Noche neón","#2a1b4a","#0f1a3a"],["Arena","#e8dcc6","#c9b896"],["Verde mesa","#2f4a3a","#1b2b22","felt"],["Alfombrilla negra","#26272a","#0d0d0f","mat"],["Mármol blanco","#ecebe8","#c8c5bf","marble"],["Escritorio nogal oscuro","#3a2518","#1c120b","walnut"]];
const TYPES={L:"Lineal",T:"Táctil",C:"Clicky",SL:"Silencioso lineal",ST:"Silencioso táctil",HE:"Magnético (HE)",AO:"Óptico analógico",EC:"Capacitivo (EC)"};
const TYPE_FILTERS=[["all","Todos"],["L","Lineal"],["T","Táctil"],["C","Clicky"],["S","Silencioso"],["HE","Magnético / analógico"],["EC","Capacitivo"]];
const HOUSING={k:"#1d1d1f",c:"clear",m:"#ebe8e1",s:"#3b3d42",w:"#f4f4f4",p:"#a596d4",y:"#f0e3b5",pk:"#f5c6d6",g:"#a7d8c5",b:"#9ec5ea",br:"#7a5a46"};
const HOUSING_N={k:"Negra",c:"Transparente",m:"Lechosa",s:"Ahumada",w:"Blanca",p:"Morada",y:"Crema",pk:"Rosa",g:"Verde",b:"Azul",br:"Marrón"};

/* [marca, modelo, tipo, actuación gf, recorrido mm, pre-recorrido mm, color stem, carcasa, fondo gf, verificado(1/0), nota]
   verificado=1: datos comprobados con ficha del fabricante o tienda especializada (oct 2026); 0: valores orientativos */
const SW_RAW=[
["Cherry","MX Red","L",45,4,2,"#d32f2f","k",null,1],
["Cherry","MX Black","L",60,4,2,"#222222","k",null,1],
["Cherry","MX Brown","T",45,4,2,"#6d4c41","k",null,1,"punto táctil ~55 cN"],
["Cherry","MX Blue","C",50,4,2.2,"#1e88e5","k",null,1,"clic a ~60 cN"],
["Cherry","MX Clear","T",55,4,2,"#e8e8e8","k",null,1,"táctil ~65 cN"],
["Cherry","MX Grey (táctil)","T",70,4,2,"#8a8a8a","k",null,1,"táctil ~80 cN"],
["Cherry","MX Green","C",70,4,2.2,"#43a047","k",null,1,"clic a ~80 cN"],
["Cherry","MX Silent Red","SL",45,3.7,1.9,"#f06292","k",null,1],
["Cherry","MX Silent Black","SL",60,3.7,1.9,"#444444","k",null,1],
["Cherry","MX Speed Silver","L",45,3.4,1.2,"#bdbdbd","k",null,1],
["Cherry","MX2A Red","L",45,4,2,"#d32f2f","k",null,1],
["Cherry","MX2A Brown","T",45,4,2,"#6d4c41","k",null,1,"punto táctil 55 cN"],
["Cherry","MX2A Blue","C",50,4,2.2,"#1e88e5","k",null,1,"clic a 60 cN"],
["Cherry","MX2A Black","L",60,4,2,"#222222","k",null,1],
["Cherry","MX2A Silent Red","SL",45,3.7,1.9,"#f06292","k",null,1],
["Gateron","Red","L",45,4,2,"#e53935","c",null,1],
["Gateron","Black","L",60,4,2,"#222222","c",null,1],
["Gateron","Yellow","L",50,4,2,"#fbc02d","c",null,1],
["Gateron","Clear","L",35,4,2,"#f5f5f5","c",null,1],
["Gateron","Brown","T",55,4,2,"#795548","c",null,1],
["Gateron","Blue","C",60,4,2.3,"#1e88e5","c",null,1],
["Gateron","Green","C",80,4,2.3,"#43a047","c",null,1],
["Gateron","Silver (speed)","L",45,3.4,1.2,"#bdbdbd","c",null,1],
["Gateron","Red Pro","L",45,4,2,"#e53935","c",50,1],
["Gateron","Yellow Pro","L",50,4,2,"#fbc02d","c",67,1],
["Gateron","Black Pro","L",60,4,2,"#222222","c",70,1],
["Gateron","Brown Pro","T",55,4,2,"#795548","c",null,1],
["Gateron","Milky Yellow","L",50,4,2,"#fbc02d","m",null,1],
["Gateron","Milky Yellow Pro","L",50,4,2,"#fbc02d","m",63,1],
["Gateron","Oil King","L",55,4,2,"#151515","k",80,1,"Milktooth indica 65 gf de fondo"],
["Gateron","Ink Black V2","L",60,4,2,"#151515","s",70,1],
["Gateron","Ink Red V2","L",45,4,2,"#c62828","s",60,1],
["Gateron","G Pro 3.0 Red","L",45,4,2,"#e53935","c",50,1],
["Gateron","G Pro 3.0 Yellow","L",50,4,2,"#fbc02d","c",67,1],
["Gateron","G Pro 3.0 Brown","T",55,4,2,"#795548","c",63,1],
["Gateron","G Pro 3.0 White","L",38,4,2,"#f5f5f5","c",45,1],
["Gateron","Silent Red","SL",45,4,2,"#e53935","c",null,1],
["Gateron","Silent Black","SL",60,4,2,"#222222","c",null,1],
["Gateron","Magnetic Jade","HE",30,3.5,null,"#2e9e77","c",55,1,"fuerza inicial 30 gf; actuación ajustable"],
["Kailh","Box White","C",45,3.6,1.8,"#fafafa","c",55,1,"clic ~55 gf"],
["Kailh","Box Jade","C",50,3.6,1.8,"#26a69a","c",65,1,"clic ~70–75 gf"],
["Kailh","Box Navy","C",75,3.6,1.8,"#1a237e","c",90,0,"act. 60–75 gf según fuente; clic ~90 gf"],
["Kailh","Box Pink","C",55,3.6,1.8,"#f8bbd0","c",55,1,"clic ~65 gf"],
["Kailh","Box Red","L",45,3.6,1.8,"#e53935","c",60,1],
["Kailh","Box Black","L",60,3.6,1.8,"#222222","c",75,1],
["Kailh","Box Brown","T",45,3.6,2,"#6d4c41","c",55,1,"táctil ~50–55 gf"],
["Kailh","Box Royal","T",45,3.6,1.8,"#c79a2a","c",70,1,"bump agresivo ~75 gf"],
["Kailh","Box Cream","L",45,4,2,"#efe2c0","y",55,1],
["Kailh","Box Silent Pink","SL",35,3.6,1.8,"#f8bbd0","c",45,1],
["Kailh","Speed Silver","L",40,3.5,1.1,"#bdbdbd","c",null,1],
["Kailh","Speed Copper","T",40,3.5,1.1,"#b87333","c",null,1],
["Kailh","Speed Gold","C",50,3.5,1.4,"#d4af37","c",null,1],
["Kailh","Pro Purple","T",50,3.6,1.7,"#7b1fa2","c",null,1,"táctil 60 gf"],
["Kailh","Pro Burgundy","L",50,3.6,1.7,"#7b1e3a","c",null,1],
["Kailh","Pro Green","C",50,3.6,1.7,"#2e7d32","c",null,1,"pico clic 60 gf"],
["NovelKeys","Cream","L",55,4,2,"#efe2c0","y",70,1],
["Akko","CS Jelly Black","L",50,4,1.9,"#222222","c",null,1],
["Akko","CS Jelly Pink","L",45,4,1.9,"#f48fb1","c",null,1],
["Akko","CS Jelly Purple","T",40,4,2,"#8e24aa","c",null,1,"táctil 56 gf"],
["Akko","CS Lavender Purple","T",36,4,1.9,"#b39ddb","p",null,1,"táctil 50 gf"],
["Akko","CS Ocean Blue","T",36,4,1.9,"#1e88e5","b",null,1,"táctil 45 gf (bump a 0,5 mm)"],
["Akko","CS Rose Red","L",43,3.5,1.9,"#e57373","pk",null,1],
["Akko","CS Silver","L",43,3,1,"#bdbdbd","c",null,1],
["Akko","V3 Cream Yellow Pro","L",50,3.3,2,"#fbc02d","y",60,1],
["Akko","V3 Cream Blue Pro","T",45,3.3,2.2,"#42a5f5","y",null,1,"punto táctil 55 gf"],
["Outemu","Red","L",45,4,2,"#e53935","k",65,1],
["Outemu","Brown","T",50,4,2,"#795548","k",65,1],
["Outemu","Blue","C",60,4,2.2,"#1e88e5","k",65,1],
["JWK","Alpaca V2","L",41,3.9,1.8,"#f8bbd0","w",62,1],
["JWK","Lilac","L",null,4,2,"#b39ddb","w",63.5,0],
["JWK","Ultimate Black","L",null,4,2,"#222222","k",58.5,1],
["JWK","C³ Tangerine","L",null,4,2,"#ff9800","c",62,1],
["JWK","C³ Kiwi","T",43,4,2,"#9ccc65","g",67,1],
["Durock","T1","T",55,4,2,"#e8e8e8","c",67,1,"actuación ~55 gf según una sola tienda"],
["Durock","Koala","T",42,4,2,"#f5f5f5","g",67,1,"táctil 65 gf"],
["Durock","Dolphin","SL",null,3.8,2,"#4fc3f7","c",62,1],
["Durock","Shrimp Silent","ST",null,4,2,"#ff8a80","c",67,1,"Silent T1 (táctil silencioso)"],
["ZealPC","Zealios V2","T",null,4,2,"#7b1fa2","c",67,1],
["ZealPC","Tealios V2","L",null,4,2,"#26a69a","c",67,0],
["ZealPC","Zilents V2","ST",null,3.6,2,"#7b1fa2","c",67,0],
["ZealPC","Roselios","SL",null,4,2,"#f48fb1","c",67,1],
["Drop","Holy Panda X","T",null,4,2,"#f5f5f5","c",67,0],
["Drop","Invyr Holy Panda","T",null,4,2,"#f5f5f5","k",67,1],
["Drop","Halo True","T",54,4,1.9,"#f5f5f5","c",100,1,"táctil 60 gf"],
["Drop","Halo Clear","T",52,4,1.9,"#f5f5f5","c",78,1,"táctil 65 gf"],
["Glorious","Panda","T",67,4,2,"#f9a825","c",null,1,"fuerza táctil"],
["TTC","Gold Pink","L",37,4,2,"#f48fb1","w",45,1,"fondo 42–45 gf según fuente"],
["TTC","Bluish White","T",42,3.5,2,"#90caf9","w",50,1,"táctil 60 gf"],
["HMX","Cloud","L",42,3.9,2,"#f5f5f5","w",50,1],
["HMX","Xinhai","L",37,3.4,2,"#80deea","w",45,1],
["HMX","Hyacinth V2","L",45,3.5,1.9,"#b39ddb","p",52,1],
["HMX","Swift","L",42,3.9,2,"#9fd3f0","w",50,1],
["KTT","Rose","L",50,4,2,"#f48fb1","pk",63.5,0,"las tiendas no coinciden (43–50 gf)"],
["KTT","Strawberry","L",43,4,1.9,"#e57373","c",62,1],
["KTT","Kang White V3","L",44,4,2,"#f5f5f5","w",55,1],
["Everglide","Aqua King V3","L",46,4,2,"#4fc3f7","c",62,1],
["Everglide","Oreo","T",45,4,2,"#222222","w",55,0],
["Gazzew","Boba U4","ST",45,3.6,null,"#f5f5f5","k",62,1],
["Gazzew","Boba U4T","T",null,4,2,"#f5f5f5","k",62,1],
["Wooting","Lekker L60","HE",40,4,null,"#ef6c00","c",60,1,"40 gf inicio – 60 gf final"],
["Wooting","Lekker L45","HE",30,4,null,"#ef6c00","c",45,1,"30 gf inicio – 45 gf final"],
["Keychron","K Pro Red","L",45,4,2,"#e53935","c",null,0],
["Keychron","K Pro Brown","T",50,4,2,"#795548","c",null,1],
["Keychron","K Pro Banana","T",57,3.3,2.2,"#fdd835","c",null,1],
["Keychron","K Pro Mint","T",67,3.3,2.2,"#7fd6b0","c",null,1],
["Topre","Realforce 45g","EC",45,4,2.2,"#e0e0e0","k",null,1],
["Geon","Raptor MX","L",42,3,1,"#ff7a1a","k",48,1],
["Geon","Raptor HE","HE",42,4,null,"#ff7a1a","k",52,1],
["Glorious","Raptor (clicky)","C",55,3.9,1.8,"#ff7a1a","k",70,1],
["Glorious","Fox","L",45,4,2,"#f28c28","c",60,1],
["Glorious","Fox Ultralight","L",30,4,2,"#f6b26b","c",40,1],
["Glorious","Fox Heavy","L",55,4,2,"#c45f12","c",65,1],
["Glorious","Lynx","L",40,4,2,"#e8e2d0","c",50,1,"versión original: 43 gf / fondo 60 gf"],
["Glorious","Mako","T",45,4,2,"#7fc1d9","c",null,1,"también versión Ultralight de 40 gf"],
["HMX","Retro C","L",45,3.5,2,"#c8a27a","y",50,1],
["HMX","Retro R","L",45,3.5,2,"#c0533a","y",50,1],
["HMX","Retro T","L",45,3.5,2,"#3f7a6b","y",50,1],
["HMX","Retro J","T",36,3,2.5,"#d9b44a","y",55,1],
["HMX","Retro Sakura","SL",42,3.7,2.2,"#f2a7bf","y",48,1],
["Gateron","North Pole 2.0 Yellow","L",50,4,2,"#fbc02d","c",67,1],
["Leobog","Graywood V4","L",40,3.6,1.5,"#9aa3ad","c",53,1,"fondo 50–53 gf según tienda"],
["Akko","V3 Piano Pro","L",45,3.5,1.9,"#d8d0f5","c",55,1,"las tiendas no coinciden (43–45 gf, 3,1–4 mm)"],
["Akko","Fairy","SL",50,3.3,2,"#f6c8e0","c",null,1,"silencioso; una ficha oficial pone 55 gf"],
["Kailh","Deep Sea Silent Pro Islet","SL",45,3.6,1.8,"#2f6fb0","c",null,1],
["Kailh","Deep Sea Silent Pro Whale","ST",40,3.6,2,"#1f4e79","c",null,1,"táctil 60 gf"],
["HMX","Sunset Gleam V2","L",42,3.5,2,"#ffb26b","w",48,1,"pre-recorrido según una sola fuente"],
["Gateron","Double-Rail Magnetic Nebula","HE",null,3.5,null,"#7a5cff","c",null,1],
["NuPhy","Mint (Gateron)","L",37,3.6,2,"#9fe3c6","c",42,1],
["NuPhy","Raspberry (Gateron)","L",46,3.4,1.2,"#e94b7a","c",50,1],
["NuPhy","Lemon (Gateron)","T",null,3.6,2,"#f3e04b","c",50,1,"pico táctil 55 gf"],
["MMD","Vivian V2","L",43,3.6,2,"#b39ddb","w",48,1,"lineal 43 gf, thocky y grave, tallo UPE, top PA12; también 28/35/53 gf"],
["Wuque Studio","WS Morandi","L",50,3.5,2,"#e6e1d8","b",60,1,"lineal 50 gf, carcasa POM, tallo UPE, muelle doble etapa 18 mm"],
["Keygeek","Y2","L",40,3.6,2,"#f3ead0","y",45,1,"lineal 40 gf, nylon amarillo lechoso, sonido grave; nº1 en ventas dic-2025; también 32/48/53 gf"],
["Gateron","Baby Kangaroo 2.0","T",59,3.4,2,"#7ed957","c",null,1,"táctil 59 gf, bump grande arriba del todo, muelle 22 mm doble etapa"],
["Gateron x Sillyworks","Type R","T",55,3,2.2,"#d62828","pk",60,1,"táctil 55 gf, recorrido corto 3 mm, todo rojo"],
["TTC","Silent Frozen V2 (Silent Glacier)","SL",39,3.5,2,"#a8d8f0","c",43,1,"silencioso lineal 39 gf, muy ligero, 3 pines, carcasa PC (color tallo sin confirmar)"],
["Akko","Penguin Silent","ST",50,3.3,2,"#f2c230","w",65,1,"silencioso táctil 50 gf, bump en P marcado; top blanco, base negra, tallo amarillo"],
["Gateron","Magnetic Jade Pro","HE",36,3.5,null,"#7fd1b0","c",null,1,"magnético lineal 36 gf, actuación ajustable, 2 pines"],
["TTC","KOM POM","HE",40,3.4,null,"#2ec4b6","w",55,1,"magnético lineal 40→55 gf, todo POM, casi sin bamboleo; exclusivo Wooting (2025)"],
["Akko","V3 Creamy Purple Pro","T",30,3,2,"#9b7fd4","p",50,1,"táctil con bump de 55 gf arriba del todo; recorrido corto 3 mm"],
["Akko","V3 Lavender Purple Pro","T",40,3.8,1.9,"#b39ddb","p",55,1,"táctil, bump de 55 gf a 0,5 mm; tallo POM"],
["Akko","V3 Matcha Green Pro","L",50,3.8,2,"#8bc34a","g",65,1,"lineal 50→65 gf, 3 pines, tallo POM antipolvo"],
["Akko","V3 Cream Black Pro","L",55,3.3,2,"#2b2b2b","s",65,1,"lineal 55→65 gf, el Jelly Black pasado a 5 pines"],
["Akko","V3 Silver Pro","L",40,3.3,1,"#c0c0c0","c",45,1,"speed: pre-recorrido 1,0 mm, 40→45 gf"],
["Akko","Cream Yellow Pro V5","L",50,3.5,2,"#fbc02d","y",55,1,"lineal 50→55 gf, tallo PA12, difusor de luz"],
["Akko","Cream Blue Pro V5","T",45,3.3,2,"#64b5f6","b",55,1,"táctil, bump de 55 gf a 0,5 mm, tallo PA12"],
["Akko","Rosewood","L",40,4,2,"#b5485d","pk",50,1,"lineal 40→50 gf, tallo de nylon; de los más vendidos de 2026"],
["Akko","Mirror","L",37,3.5,2,"#e8e8e8","w",42,1,"lineal muy ligero 37→42 gf, tallo POK; lo fabrica HMX"],
["Akko","Botany","L",38,3.6,2,"#7cb342","g",45,1,"lineal 38→45 gf; el Rosewood en tono medio"],
["HMX","YG Macchiato","L",42,4,2,"#c8a27a","m",50,1,"lineal 42→50 gf, tallo POK, diseño de YG Studio"],
["HMX","Macchiato V2","L",50,3.8,2,"#c8a27a","m",57,1,"lineal 50→57 gf, tallo POK"],
["HMX","Ash","L",40,3.6,2,"#9e9e9e","s",48,1,"lineal 40→48 gf, tallo POK, diseño de Key of Life"],
["HMX","Blossom","L",42,3.7,2,"#f5b5c8","pk",48,1,"lineal 42→48 gf, tallo H3, diseño de JKDK"],
["HMX","Toast","L",45,3.6,1.8,"#d9a066","y",53,1,"lineal 45→53 gf, tallo H2 (POM+PTFE), diseño de Rena Lab"],
["HMX","Dirty Pink","L",50,3.6,2,"#d48a9a","pk",57,1,"lineal 50→57 gf, tallo H2"],
["HMX","Sogurt V2","L",37,3.8,2,"#f4f1e8","w",45,1,"lineal ligero 37→45 gf, tallo LY"],
["HMX","Blue Star","ST",35,3.65,2.5,"#5c8fd6","c",48,1,"silencioso táctil 35→48 gf; top PC, base con TPE"],
["HMX","Butter Silent Tactile","ST",42,3.7,2.5,"#f3dd8a","y",50,1,"silencioso táctil 42→50 gf, carcasa de nylon"],
["HMX","Lulu Silent","SL",45,3.8,2,"#f7c6d9","c",52,1,"silencioso 45→52 gf, top PC"],
["Durock","Ice King Linear","L",52,3.5,2,"#dff3fb","c",62,1,"lineal 52→62 gf, todo nylon, muelle progresivo dorado"],
["Durock","Ice King Tactile","T",58,3.5,2,"#dff3fb","c",68,1,"táctil 58→68 gf, todo nylon"],
["Durock","Mocha Silk","L",48,3.8,2,"#8d6e63","br",56,1,"lineal 48→56 gf, carcasa de POK"],
["Durock","Mocha Chocolate","T",55,3.8,2,"#5d4037","br",62,1,"táctil estilo T1, 55→62 gf, carcasa de POK"],
["Durock","POM Piano","L",48,4,2,"#f5f5f5","w",63.5,1,"lineal 48→63,5 gf, carcasa de POM"],
["Durock","Sea Glass","L",45,3.8,2,"#9fd8cf","g",62,1,"lineal 45→62 gf, nylon + UHMWPE"],
["Durock","Daybreak","SL",67,4,null,"#9ec5ea","s",67,1,"silencioso, 67 gf constantes; recolor del Silent Alpaca"],
["Durock","Sunflower (POM T1)","T",null,4,2,"#f2c230","y",67,1,"táctil estilo T1 con carcasa de POM; 67 gf a fondo"],
["Keygeek","Y2X","L",40,3.6,2,"#f3ead0","y",45,1,"lineal 40→45 gf, tallo U8; también 32/48/53 gf"],
["Keygeek","Blue Cheese V2","L",null,3.8,2,"#6fa8dc","b",52,1,"lineal, 52 gf a fondo, tallo L4 (POM modificado)"],
["Huano","Sakura V2","L",35,3.6,2,"#f8bbd0","pk",45,1,"lineal ligero 35→45 gf, top de POK"],
["Cherry","Nixie","L",63.5,4,2,"#1d1d1f","c",80,1,"MX Black con top transparente, 63,5→80 gf"],
["Gateron","Smoothie","L",40,3.6,2,"#f5f5f5","w",null,1,"lineal 40 gf, todo POM"],
["Gateron","Mint Smoothie","SL",45,4,2,"#a7d8c5","g",null,1,"silencioso lineal 45 gf, todo POM"],
["Gateron","Grape Smoothie","ST",60,3.8,1.5,"#9575cd","p",63,1,"silencioso táctil 60→63 gf, todo POM"],
["Outemu","Cream Yellow Pro","ST",50,3.3,2,"#fbc02d","y",60,1,"silencioso táctil 50→60 gf, muy barato"],
["Gateron","Optical Red (KS-15)","L",45,4,2,"#e53935","c",null,1,"óptico: solo vale en PCB óptica Gateron; 45 gf"],
["Gateron","Optical Yellow (KS-15)","L",35,3.2,1,"#fbc02d","c",null,1,"óptico rápido: 35 gf, pre-recorrido 1,0 mm"],
["Gateron","Optical Silver (KS-15)","L",45,3.2,1,"#b0b4ba","c",null,1,"óptico speed: 45 gf, pre-recorrido 1,0 mm, recorrido 3,2 mm"],
["Gateron","Optical White (KS-15)","L",35,4,2,"#f4f4f4","c",null,1,"óptico ligero 35 gf"],
["Gateron","Optical Black (KS-15)","L",60,4,2,"#212121","c",null,1,"óptico pesado 60 gf"],
["Gateron","Optical Brown (KS-15)","T",55,4,2,"#795548","c",null,1,"óptico táctil 55 gf"],
["Gateron","Optical Blue (KS-15)","C",55,4,2,"#1e88e5","c",null,1,"óptico clicky 55 gf"],
["Akko","Creamy Yellow U1","L",45,3.6,2,"#f3d36b","m",55,1,"serie U1 (2026): top de POM, 35→55 gf, sonido más grave que el V3"],
["Akko","Creamy Purple U1","T",45,3.2,2,"#9b7fd4","m",50,1,"serie U1: bump de 57 gf, recorrido corto 3,2 mm"],
["Akko","Piano U1","L",45,3.5,2,"#d8d8d8","c",50,1,"serie U1: top PC, tallo LY, 38→50 gf"],
["Akko","Crystal Silver U1","L",35,3.6,1,"#c9ccd1","c",50,1,"serie U1 speed: 35 gf con 1,0 mm de pre-recorrido, todo PC/PA12"],
["Gateron","Baby Raccoon 2.0","L",55,3.6,2,"#8d8f94","c",63.5,1,"lineal 55→63,5 gf, muelle dorado, difusor de luz"],
["Gateron","Plus","L",46,4,2,"#f4f1e8","m",55,1,"lineal de PA66 lechoso con tope en los raíles, diseño de Sensy"],
["Gateron","Snowy Yellow","T",60,3.4,2,"#fbe7a1","w",68,1,"táctil pesado con tope adelantado (early bottom-out) y muelle de doble etapa"],
["Gateron","Snowy Pink","L",40,3.6,2,"#f8c8d6","w",null,1,"lineal 40 gf con tope adelantado, todo POM"],
["Gateron","Snowy Silver","L",35,3.4,1.2,"#d6d9de","w",null,1,"lineal speed 35 gf con tope adelantado"],
["Gateron","Magnetic Jade Silent","HE",33,3.2,null,"#7fd1b0","c",45,1,"magnético silencioso (silicona arriba y abajo), 33→45 gf"],
["Gateron","Black Lotus HE","HE",35,4,null,"#1d1d1f","w",45,1,"magnético lineal de recorrido completo (4,0 mm), 35→45 gf"],
["Gateron","Magnetic Jade Attraction","HE",30,3.2,null,"#8fd6b9","c",null,1,"magnético ligero 30 gf (2026)"]
];
const toSw=r=>({brand:r[0],name:r[1],type:r[2],force:r[3],travel:r[4],pre:r[5],stem:r[6],housing:r[7],bottom:r[8]??null,v:r[9]?1:0,note:r[10]||""});
const SW_PRICE=[[0.42,0],[0.42,0],[0.42,0],[0.42,0],[0.6,0],[0.6,0],[0.6,0],[0.55,0],[0.55,0],[0.5,0],[0.41,1],[0.41,1],[0.41,1],[0.41,1],[0.41,1],[0.25,0],[0.25,0],[0.25,0],[0.25,0],[0.25,0],[0.25,0],[0.25,0],[0.27,0],[0.3,0],[0.3,0],[0.3,0],[0.3,0],[0.27,0],[0.36,1],[0.62,1],[0.68,0],[0.68,0],[0.28,0],[0.36,1],[0.36,1],[0.28,0],[0.35,0],[0.35,0],[0.75,0],[0.4,1],[0.47,1],[0.31,0],[0.31,0],[0.3,0],[0.3,0],[0.3,0],[0.33,0],[0.4,0],[0.35,0],[0.28,0],[0.28,0],[0.28,0],[0.28,0],[0.28,0],[0.28,0],[0.6,0],[0.32,1],[0.32,0],[0.32,0],[0.32,0],[0.32,0],[0.32,0],[0.32,0],[0.24,1],[0.28,0],[0.15,0],[0.15,0],[0.15,0],[0.55,0],[0.37,1],[0.3,1],[0.6,0],[0.6,0],[0.45,1],[0.55,0],[0.55,0],[0.6,0],[1,0],[1,0],[1.2,0],[1.2,0],[0.8,0],[1.25,0],[0.75,0],[0.75,0],[0.5,1],[0.4,0],[0.4,0],[0.4,0],[0.33,1],[0.45,1],[0.4,0],[0.27,1],[0.63,1],[0.45,1],[0.55,0],[0.55,0],[0.67,1],[0.67,0],[0.85,0],[0.85,0],[0.38,1],[0.38,1],[0.38,1],[0.38,1],[1.5,0],[0.5,0],[0.5,0],[0.5,0],[0.36,1],[0.41,1],[0.33,1],[0.5,1],[0.36,1],[0.4,0],[0.4,0],[0.4,0],[0.4,0],[0.4,0],[0.4,0],[0.35,0],[0.37,1],[0.37,1],[0.45,0],[0.45,0],[0.52,0],[0.75,0],[0.38,0],[0.38,0],[0.38,0],[0.32,1],[0.37,1],[0.39,1],[0.39,1],[0.6,1],[0.5,1],[0.37,1],[0.66,1],[0.95,0],[0.26,1],[0.26,1],[0.26,0],[0.24,0],[0.26,0],[0.29,1],[0.29,1],[0.37,1],[0.3,0],[0.35,0],[0.33,0],[0.35,1],[0.35,0],[0.33,0],[0.44,0],[0.38,1],[0.35,0],[0.38,1],[0.38,0],[0.4,0],[0.48,0],[0.48,0],[0.3,0],[0.28,0],[0.46,0],[0.42,0],[0.6,0],[0.52,0],[0.31,0],[0.39,1],[0.45,1],[0.36,0],[0.3,0],[0.35,0],[0.35,0],[0.31,1],[0.15,0],[0.15,0],[0.15,0],[0.15,0],[0.15,0],[0.15,0],[0.15,0],[0.2,1],[0.26,1],[0.24,0],[0.24,0],[0.45,0],[0.26,0],[0.35,0],[0.35,0],[0.35,0],[0.6,0],[0.6,0],[0.7,0]]; // [€/ud, 1=precio real de tienda · 0=estimado por serie] (oct 2026)
const BASE_SW=SW_RAW.map((r,i)=>Object.assign(toSw(r),{eur:SW_PRICE[i][0],ex:SW_PRICE[i][1]}));
const STAB_EUR={screw:17.95,clip:9.9,plate:11.0}; // juego completo 4×2u + 1×6,25u (screw: Durock V2 real; clip/plate estimados)
const USD_EUR=0.889;
const NF2=new Intl.NumberFormat(I18N.loc,{minimumFractionDigits:2,maximumFractionDigits:2}),NF0=new Intl.NumberFormat(I18N.loc,{maximumFractionDigits:0});
const fmtE=x=>x==null?"—":(x<10?NF2.format(Math.round(x*100)/100):NF0.format(Math.round(x)))+" €";
let customSw=store.get("keeblab-custom-sw",[]);
const allSw=()=>BASE_SW.concat(customSw);

/* ============ leyendas ============ */
const US={grave:["`","~"],"1":["1","!"],"2":["2","@"],"3":["3","#"],"4":["4","$"],"5":["5","%"],"6":["6","^"],"7":["7","&"],"8":["8","*"],"9":["9","("],"0":["0",")"],minus:["-","_"],equal:["=","+"],lbracket:["[","{"],rbracket:["]","}"],backslash:["\\","|"],semicolon:[";",":"],quote:["'","\""],comma:[",","<"],period:[".",">"],slash:["/","?"]};
const UK=Object.assign({},US,{grave:["`","¬","¦"],"2":["2","\""],"3":["3","£"],"4":["4","$","€"],quote:["'","@"],nonus_hash:["#","~"],nonus_bslash:["\\","|"]});
const ES={grave:["º","ª","\\"],"1":["1","!","|"],"2":["2","\"","@"],"3":["3","·","#"],"4":["4","$","~"],"5":["5","%"],"6":["6","&","¬"],"7":["7","/"],"8":["8","("],"9":["9",")"],"0":["0","="],minus:["'","?"],equal:["¡","¿"],lbracket:["`","^","["],rbracket:["+","*","]"],semicolon:["Ñ"],quote:["´","¨","{"],nonus_hash:["Ç","","}"],backslash:["Ç","","}"],nonus_bslash:["<",">"],comma:[",",";"],period:[".",":"],slash:["-","_"]};
const MODS={
 en:{esc:"Esc",tab:"Tab",caps:"Caps Lock",lshift:"Shift",rshift:"Shift",lctrl:"Ctrl",rctrl:"Ctrl",lwin:"Win",rwin:"Win",lalt:"Alt",ralt:"Alt",menu:"Menu",fn:"Fn",bksp:"Backspace",enter:"Enter",del:"Del",ins:"Ins",home:"Home",end:"End",pgup:"PgUp",pgdn:"PgDn",prtsc:"PrtSc",scrlk:"ScrLk",pause:"Pause",numlk:"Num Lock",kpenter:"Enter"},
 es:{esc:"Esc",tab:"Tab",caps:"Bloq Mayús",lshift:"⇧",rshift:"⇧",lctrl:"Ctrl",rctrl:"Ctrl",lwin:"Win",rwin:"Win",lalt:"Alt",ralt:"Alt Gr",menu:"Menú",fn:"Fn",bksp:"←",enter:"Intro ↵",del:"Supr",ins:"Insert",home:"Inicio",end:"Fin",pgup:"Re Pág",pgdn:"Av Pág",prtsc:"Impr Pant",scrlk:"Bloq Despl",pause:"Pausa",numlk:"Bloq Num",kpenter:"Intro"}
};
const ARROWS={up:"↑",down:"↓",left:"←",right:"→"};
const KP={kp0:"0",kp1:"1",kp2:"2",kp3:"3",kp4:"4",kp5:"5",kp6:"6",kp7:"7",kp8:"8",kp9:"9",kpdot:".",kpslash:"/",kpstar:"*",kpminus:"-",kpplus:"+"};
const ALPHA_IDS=new Set(["grave","minus","equal","lbracket","rbracket","backslash","semicolon","quote","comma","period","slash","nonus_hash","nonus_bslash","kpdot"]);

function legendFor(id,lang,iso){
  if(ARROWS[id])return{t:"arrow",m:ARROWS[id]};
  if(id==="space")return null;
  if(/^[a-z]$/.test(id))return{t:"letter",b:id.toUpperCase(),a:(lang==="es"&&id==="e")?"€":""};
  if(/^f\d{1,2}$/.test(id))return{t:"mod",m:id.toUpperCase()};
  if(KP[id]!==undefined)return /\d/.test(KP[id])?{t:"letter",b:KP[id],a:""}:{t:"sym",b:KP[id],s:"",a:""};
  const tbl=lang==="es"?ES:(iso?UK:US);
  if(tbl[id]){const [b,s="",a=""]=tbl[id];if(!s&&/^[A-ZÑÇ]$/.test(b))return{t:"letter",b,a};return{t:"sym",b,s,a}}
  let m=MODS[lang==="es"?"es":"en"][id];
  if(id==="ralt"&&iso&&lang==="en")m="Alt Gr";
  return m?{t:"mod",m}:null;
}
function keyClass(id){if(/^[a-z0-9]$/.test(id)||ALPHA_IDS.has(id)||/^kp\d$/.test(id))return"alpha";return"mod"}

/* ============ layouts (unidades de 1u) ============ */
function R(k,y,x,list){for(const it of list){if(typeof it==="number"){x+=it;continue}const [id,w=1,h=1]=it;k.push({id,x,y,w,h});x+=w}return x}
const F=n=>["f"+n];
const NUM=["grave","1","2","3","4","5","6","7","8","9","0","minus","equal"].map(k=>[k]);
const QR=[..."qwertyuiop"].map(k=>[k]).concat([["lbracket"],["rbracket"]]);
const AR=[..."asdfghjkl"].map(k=>[k]).concat([["semicolon"],["quote"]]);
const ZR=[..."zxcvbnm"].map(k=>[k]).concat([["comma"],["period"],["slash"]]);
const BOT_FULL=[["lctrl",1.25],["lwin",1.25],["lalt",1.25],["space",6.25],["ralt",1.25],["rwin",1.25],["menu",1.25],["rctrl",1.25]];
const BOT_65=[["lctrl",1.25],["lwin",1.25],["lalt",1.25],["space",6.25],["ralt",1],["fn",1],["rctrl",1]];
function alpha4(k,x,y,iso,rs){
  R(k,y,x,[...NUM,["bksp",2]]);
  if(!iso){
    R(k,y+1,x,[["tab",1.5],...QR,["backslash",1.5]]);
    R(k,y+2,x,[["caps",1.75],...AR,["enter",2.25]]);
    R(k,y+3,x,[["lshift",2.25],...ZR,["rshift",rs]]);
  }else{
    R(k,y+1,x,[["tab",1.5],...QR]);
    k.push({id:"enter",x:x+13.5,y:y+1,w:1.5,h:2,iso:true});
    R(k,y+2,x,[["caps",1.75],...AR,["nonus_hash"]]);
    R(k,y+3,x,[["lshift",1.25],["nonus_bslash"],...ZR,["rshift",rs]]);
  }
}
const scrMode=()=>{try{return(st.look&&st.look.scr)||""}catch(e){return""}};
function buildLayout(size,iso){
  const k=[];let W=15,H=5;
  const FROW=[1,2,3,4,5,6,7,8,9,10,11,12].map(F);
  if(size==="60"||size==="60k"){alpha4(k,0,0,iso,2.75);R(k,4,0,BOT_FULL);W=15;H=5;
    if(size==="60k"){k.push({id:"knob",x:15.25,y:0,w:1,h:1,dev:1});W=16.25}}
  else if(size==="98s"||size==="98k"){ // estilo 98% compacto con pantalla y rueda (o solo rueda) arriba a la derecha
    R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8)]);
    if(size==="98s"&&scrMode()!=="top")k.push({id:"screen",x:14.5,y:0,w:3.1,h:1,dev:1});else R(k,0,15,[["prtsc"],["ins"],["home"]]);
    k.push({id:"knob",x:18,y:0,w:1,h:1,dev:1});
    const y=1.25;alpha4(k,0,y,iso,1.75);
    R(k,y,15,[["del"],["numlk"],["kpslash"],["kpstar"]]);
    R(k,y+1,15,[["kp7"],["kp8"],["kp9"],["kpminus"]]);
    R(k,y+2,15,[["kp4"],["kp5"],["kp6"],["kpplus"]]);
    k.push({id:"up",x:14,y:y+3,w:1,h:1});R(k,y+3,15,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);
    R(k,y+4,0,[...BOT_65,["left"],["down"],["right"],["kp0"],["kpdot"]]);
    W=19;H=y+5;
  }
  else if(size==="65k"){
    alpha4(k,0,0,iso,1.75);k.push({id:"knob",x:15,y:0,w:1,h:1,dev:1});
    ["del","pgup","pgdn"].forEach((id,i)=>k.push({id,x:15,y:i+1,w:1,h:1}));k.push({id:"up",x:14,y:3,w:1,h:1});
    R(k,4,0,[...BOT_65,["left"],["down"],["right"]]);W=16;H=5;
  }
  else if(size==="65"||size==="75"||size==="75s"||size==="75k"){
    let y=0;
    if(size==="75"){R(k,0,0,[["esc"],...FROW,["prtsc"],["ins"],["del"]]);y=1.25}
    if(size==="75k"){R(k,0,0,[["esc"],...FROW,["prtsc"],["del"]]);k.push({id:"knob",x:15,y:0,w:1,h:1,dev:1});y=1.25}
    if(size==="75s"){const sc=scrMode(); // dónde va la pantalla según el modelo
      if(sc==="under"||sc==="end"){R(k,0,0,[["esc"],...FROW,["prtsc"],["del"]]);k.push({id:"knob",x:15,y:0,w:1,h:1,dev:1})} // fila F completa: sin hueco junto a la rueda
      else if(sc==="frk"){R(k,0,0,[["esc"],...FROW]);k.push({id:"knob",x:13.2,y:0,w:1,h:1,dev:1},{id:"screen",x:14.3,y:0,w:1.7,h:1,dev:1})}
      else if(sc==="key"){R(k,0,0,[["esc"],...FROW,["del"]]);k.push({id:"screen",x:14,y:0,w:1,h:1,dev:1},{id:"knob",x:15,y:0,w:1,h:1,dev:1})}
      else{R(k,0,0,[["esc"],...FROW]);k.push({id:"screen",x:13.25,y:0,w:1.55,h:1,dev:1},{id:"knob",x:15,y:0,w:1,h:1,dev:1})}
      y=1.25}
    alpha4(k,0,y,iso,1.75);
    (size==="75"||size==="75k"?["home","pgup","pgdn"]:size==="75s"&&scrMode()==="under"?["screen","pgup","pgdn"]:size==="75s"&&(scrMode()==="end"||scrMode()==="key")?["home","pgup","pgdn"]:["del","pgup","pgdn"]).forEach((id,i)=>k.push(id==="screen"?{id,x:15,y:y+i,w:1,h:1,dev:1}:{id,x:15,y:y+i,w:1,h:1}));
    k.push({id:"up",x:14,y:y+3,w:1,h:1},size==="75s"&&scrMode()==="end"?{id:"screen",x:15,y:y+3,w:1,h:1,dev:1}:{id:"end",x:15,y:y+3,w:1,h:1});
    R(k,y+4,0,[...BOT_65,["left"],["down"],["right"]]);
    W=16;H=y+5;
  }
  else if(size==="tkl"||size==="100"||size==="tklk"){
    const scrT=size!=="100"&&scrMode()==="fr"; // TKL con pantalla arriba a la derecha (QK80, Apex Pro TKL, GMK87…)
    R(k,0,0,[["esc"],1,...FROW.slice(0,4),.5,...FROW.slice(4,8),.5,...FROW.slice(8),.25,...(scrT?[]:[["prtsc"],["scrlk"],...(size==="tklk"?[]:[["pause"]])])]);
    if(scrT)k.push({id:"screen",x:15.25,y:0,w:size==="tklk"?1.85:3,h:1,dev:1});
    if(size==="tklk")k.push({id:"knob",x:17.25,y:0,w:1,h:1,dev:1});
    const y=1.5;alpha4(k,0,y,iso,2.75);R(k,y+4,0,BOT_FULL);
    R(k,y,15.25,[["ins"],["home"],["pgup"]]);R(k,y+1,15.25,[["del"],["end"],["pgdn"]]);
    k.push({id:"up",x:16.25,y:y+3,w:1,h:1});R(k,y+4,15.25,[["left"],["down"],["right"]]);
    W=18.25;H=6.5;
    if(size==="100"){const x=18.5;
      R(k,y,x,[["numlk"],["kpslash"],["kpstar"],["kpminus"]]);
      R(k,y+1,x,[["kp7"],["kp8"],["kp9"],["kpplus",1,2]]);
      R(k,y+2,x,[["kp4"],["kp5"],["kp6"]]);
      R(k,y+3,x,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);
      R(k,y+4,x,[["kp0",2],["kpdot"]]);W=22.5}
  }
  else if(size==="40"){
    R(k,0,0,[["esc"],...[..."qwertyuiop"].map(c=>[c]),["bksp",1.75]]);
    R(k,1,0,[["tab",1.25],...[..."asdfghjkl"].map(c=>[c]),["semicolon"],["enter",1.5]]);
    if(!iso)R(k,2,0,[["lshift",1.75],...ZR,["rshift",1]]);
    else R(k,2,0,[["lshift",1.25],["nonus_bslash"],...ZR.slice(0,9),["rshift",1.5]]);
    R(k,3,0,[["lctrl",1.25],["lwin",1.25],["lalt",1.25],["space",6.25],["ralt",1.25],["fn",1.5]]);
    W=12.75;H=4;
  }
  return{keys:k,W,H};
}

/* ============ teclados de marca (configuración de serie aproximada) ============ */
const TH=(a,al,m,ml,ac,acl)=>({alpha:a,alphaLeg:al,mod:m,modLeg:ml,accent:ac,accentLeg:acl});
const TH_BLACK=TH("#1d1e21","#ededed","#1d1e21","#ededed","#1d1e21","#ededed"),TH_WHITE=TH("#f1f1f1","#2a2a2a","#f1f1f1","#2a2a2a","#f1f1f1","#2a2a2a");
const SWX=(brand,name,type="L")=>({brand,name,type,force:null,travel:4,pre:null,stem:type==="T"?"#795548":type==="C"?"#1e88e5":"#e53935",housing:"c",bottom:null,v:0,note:""});
const PLAT={mx:"Hot-swap MX (mecánico)",he:"Magnético (Hall effect)",optical:"Óptico propietario",ec:"Capacitivo (EC/Topre)"};
const isOptical=s=>s.type==="AO"||/óptic|optical|\bOPX\b/i.test(s.name||"");
function swCompat(s,plat){plat=plat||st.plat||"mx";
  if(plat==="he")return s.type==="HE";if(plat==="optical")return isOptical(s);if(plat==="ec")return s.type==="EC";
  return["L","T","C","SL","ST"].includes(s.type)&&!isOptical(s)}
function platOfSw(s){return s.type==="HE"?"he":isOptical(s)?"optical":s.type==="EC"?"ec":"mx"}
function ensureCompat(silent){ // si el switch actual no vale para este teclado, pone uno que sí
  if(swCompat(st.sw))return;const pick=BASE_SW.find(x=>x.v&&swCompat(x))||BASE_SW.find(x=>swCompat(x));
  if(pick){const old=`${st.sw.brand} ${st.sw.name}`;st.sw=Object.assign({},pick);if(!silent)toast(`${old} no es compatible con este teclado: cambiado a ${pick.brand} ${pick.name}`)}}
const STOCK_SW=[["Razer","Green","C",50,4,1.9,"#43a047","k",null,1],["Razer","Orange","T",45,4,1.9,"#fb8c00","k",null,1],["Razer","Yellow","L",45,3.5,1.2,"#fdd835","k",null,1],["Logitech","GX Blue","C",50,3.7,2,"#1e88e5","k",null,1],["Logitech","GX Brown","T",50,4,1.9,"#795548","k",null,1],["Logitech","GX Red","L",50,4,1.9,"#e53935","k",null,1],["SteelSeries","OmniPoint 2.0","HE",45,4,null,"#e0e0e0","k",null,0,"actuación ajustable 0,1–4,0 mm (antes 0,2–3,8)"],["Razer","Linear Optical (Red)","L",45,3.5,1.2,"#e53935","k",null,1,"1ª gen: 40 gf y 1,0 mm"],["Razer","Clicky Optical (Purple)","C",45,3.5,1.5,"#8e24aa","k",null,1],["Corsair","MLX Red","L",45,4,1.9,"#e53935","c",null,1],["Newskill","NewSwitch Red","L",null,4,null,"#e53935","c",null,1],["Newskill","NewSwitch Purple","T",null,4,null,"#8e24aa","c",null,1],["Newskill","NewSwitch Green","C",null,4,null,"#43a047","c",null,1],["Corsair","MGX (magnético)","HE",null,4,null,"#e0e0e0","k",55,1,"fuerza 30–55 gf según punto de actuación (0,1–4,0 mm)"],["Ajazz","Magnético AK680 MAX","HE",null,3.5,null,"#e8e8e8","c",40,1,"40 gf es la fuerza a recorrido completo"],["Razer","Analog Optical","AO",null,3.5,null,"#7b1fa2","k",null,1,"54 gf en el punto mínimo (1,5 mm); actuación 1,5–3,6 mm"],["Trust","GXT-RED","L",null,4,null,"#e53935","k",null,0,"Trust no publica fuerza ni recorrido"]].map(r=>toSw(r)); // switches propietarios: solo vienen montados en su teclado
const swOf=(b,n)=>{const st0=STOCK_SW.find(x=>x.brand===b&&x.name===n);if(st0)return Object.assign({},st0,{stock:1});const f=BASE_SW.find(x=>x.brand===b&&x.name===n);return f?Object.assign({},f):SWX(b,n)};
const TH_GAME=TH("#1d1e21","#e4e4e4","#1d1e21","#e4e4e4","#1d1e21","#e4e4e4"),TH_GAME_W=TH("#eeeeec","#9da1a8","#eeeeec","#9da1a8","#eeeeec","#9da1a8");
const GAME={legStyle:"shine",legendPos:"top",profile:"oem",rgb:true}; // keycaps gaming típicas: leyenda arriba y translúcida
const PRESETS=[
  ["Yunzii","AL80",{look:{"scr":"under","b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},lookInfo:"Carcasa de aluminio con tornillos Allen; pantalla LCD a la derecha (zona superior derecha) que muestra conexión/batería/hora; rueda junto a Supr; LED de estado grande junto a la flecha izquierda; peso trasero con acabado",price:115,priceX:0,size:"75s",material:"alu",caseColor:"#c9cbce",sw:SWX("Yunzii","Cocoa Cream V2"),theme:TH("#f1f1f1","#2b2b2b","#b9bcc0","#2b2b2b","#b9bcc0","#2b2b2b"),themeName:"Silver de serie",capMat:"PBT",rgb:true,info:"Pantalla LCD y rueda metálica arriba a la derecha."}],
  ["Yunzii","B75 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"itw"},lookInfo:"USB-C, selector de 3 posiciones (BT/cable/2.4G) y hueco para el receptor en el canto trasero; rueda multifunción pulsable arriba a la derecha; carcasa de plástico, colores gris, negro-verde o rosa-morado; 45 mm de alto a",price:55,priceX:0,size:"75k",material:"abs",caseColor:"#c4c5c3",sw:SWX("Yunzii","Milk"),theme:TH("#e3e3e0","#2b2b2b","#9a9c9f","#1d1e21","#9a9c9f","#1d1e21"),themeName:"Gris de serie",capMat:"PBT",rgb:true,info:"Trae keycaps marrones de recambio para Esc, Enter, flechas y espacio (no montadas)."}],
  ["Glorious","GMMK Pro",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":6,"k":"abituw"},lookInfo:"Carcasa CNC de aluminio (negro o White Ice) sin patas; rueda de aluminio arriba a la derecha (plata o dorada); tiras RGB laterales a ambos lados (side glow); 32 mm de grosor",price:120,priceX:0,stab:"screw",size:"75k",material:"alu",caseColor:"#2b2c2f",sw:swOf("Glorious","Fox"),theme:TH("#f1f1f1","#1d1e21","#f1f1f1","#1d1e21","#f1f1f1","#1d1e21"),themeName:"Black Slate prebuilt (keycaps blancas)",capMat:"PBT",rgb:true,sideLight:true,info:"Tiras RGB en los laterales y rueda."}],
  ["Glorious","GMMK 2 65%",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"tw"},lookInfo:"Puerto USB-C empotrado en la carcasa; pequeños elementos de luz integrados en los laterales izquierdo y derecho; base de aluminio anodizado; patas traseras plegables; 900 g",price:75,priceX:0,size:"65",material:"alu",caseColor:"#1f2023",sw:swOf("Glorious","Fox"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",sideLight:true,info:"Marco de aluminio, luces laterales difusas."})],
  ["Akko","5075B Plus",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},lookInfo:"Rueda arriba a la derecha (pulsar alterna volumen/luz); carcasa ABS, gasket mount, RGB south-facing; 335x146x42 mm; luz verde de carga en el teclado",price:100,priceX:1,size:"75k",material:"abs",caseColor:"#1f2023",sw:swOf("Akko","V3 Cream Yellow Pro"),theme:TH("#2a2b2e","#c9cbce","#8a8d91","#1d1e21","#8a8d91","#1d1e21"),themeName:"Black & Silver de serie",capMat:"PBT",rgb:true}],
  ["Akko","3068B Plus",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":"beiw"},lookInfo:"Único USB-C en el canto trasero; esquinas redondeadas sin bisel superior; teclado bastante alto; patas con dos inclinaciones; teclas bicolor o tricolor según edición; chasis blanco, negro o rosa",price:85,priceX:1,size:"65",material:"abs",caseColor:"#1f2023",sw:swOf("Akko","V3 Cream Yellow Pro"),theme:TH("#1d1e21","#d4a838","#4a4c50","#d4a838","#d9a521","#1d1e21"),themeName:"Black & Gold de serie",capMat:"PBT",accEsc:true,accEnter:true,rgb:true}],
  ["Corsair","K70 RGB PRO",Object.assign({},GAME,{look:{"b":"tc","bs":"light","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"tr","e":"auto","f":0,"a":0,"k":"biw"},lookInfo:"Marco de aluminio con teclas flotantes; teclas multimedia y rueda de volumen de aluminio arriba a la derecha; cable USB-C extraíble; reposamuñecas magnético de tacto suave; interruptor de modo torneo",price:140,priceX:0,size:"100",material:"alu",caseColor:"#1f2023",sw:swOf("Cherry","MX Red"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,media:true,wrist:true,info:"Placa de aluminio cepillado, rueda de volumen metálica."})],
  ["Corsair","K65 RGB MINI",Object.assign({},GAME,{look:{"b":"back","bs":"printed","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"sharp","f":0,"a":0,"k":"betuw"},lookInfo:"Logo de las velas de Corsair en negro brillo en el canto trasero, a la izquierda; 'K65' impreso en los laterales; marcos finos de plástico con cantos algo afilados; inclinación fija bastante pronunciada sin patas; versio",price:55,priceX:1,size:"60",material:"abs",caseColor:"#1f2023",sw:swOf("Cherry","MX Speed Silver"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,info:"Placa blanca que refleja el RGB; en España se vende mucho con MX Red."})],
  ["Corsair","K65 PLUS",{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":2,"ind":"none","e":"round","f":0,"a":10,"k":"aetw"},lookInfo:"En el canto trasero: USB-C, hueco para el dongle, selector Win/Mac y selector off/USB/2.4G/BT; rueda metálica moleteada sin luz junto a Supr; LED de batería en el borde izquierdo junto al botón de retroiluminación; tapa ",price:145,priceX:0,size:"75k",material:"abs",caseColor:"#3a3f4b",sw:swOf("Corsair","MLX Red"),theme:TH("#8a8f99","#f1f1f1","#262b3a","#f1f1f1","#c0c3c8","#2a2d33"),themeName:"Midnight Grey de serie",capMat:"PBT",accEsc:true,spaceColor:"accent",rgb:true,info:"Esc plateada con logo y barra espaciadora decorada."}],
  ["Razer","BlackWidow V4 75%",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"tw"},lookInfo:"Rueda de volumen y botones multifunción y mute arriba a la derecha; iluminación RGB inferior (underglow); reposamuñecas magnético de polipiel; USB-C",price:157,priceX:1,size:"75k",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Orange"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",sideLight:true,wrist:true,info:"Rueda y botones multimedia arriba a la derecha, luz inferior en los laterales."})],
  ["Razer","BlackWidow V3",Object.assign({},GAME,{look:{"b":"front","bs":"light","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"tr","e":"auto","f":0,"a":6,"k":"abitw"},lookInfo:"Tapa de aluminio negro mate y resto de plástico; logo Razer centrado en el frontal (retroiluminado); rueda multifunción y tecla multimedia arriba a la derecha; cable USB-A fijo con canales de salida inferiores; reposamuñ",price:105,priceX:0,size:"100",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Green"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true,media:true,wrist:true})],
  ["Razer","Huntsman Mini",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"itw"},lookInfo:"60% con cable USB-C extraíble; acabados negro o blanco",price:94,priceX:1,size:"60",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Linear Optical (Red)"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,info:"Funciones de la capa Fn impresas en el frontal de las teclas."})],
  ["Logitech","G PRO X TKL",Object.assign({},GAME,{look:{"b":"tl","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"sharp","f":0,"a":0,"k":"betuw"},lookInfo:"Logo G sin luz arriba a la izquierda (plata en blanco/rosa, blanco en negro); bisel superior con teclas multimedia, mute y rueda de volumen con goma arriba a la derecha; interruptor de encendido detrás junto a la rueda; ",price:178,priceX:1,size:"tkl",material:"abs",caseColor:"#1f2023",sw:swOf("Logitech","GX Brown"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",media:true})],
  ["Logitech","G512",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"tr","e":"auto","f":0,"a":0,"k":"itw"},lookInfo:"Tapa de aleación de aluminio cepillado; logo G de metal pulido sin luz; cable fijo con passthrough USB; canales para cables en la base",price:90,priceX:1,size:"100",material:"alu",caseColor:"#2b2d30",sw:swOf("Logitech","GX Brown"),theme:TH_GAME,themeName:"Carbon de serie",capMat:"ABS",floating:true})],
  ["Mars Gaming","MK80",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"tw"},lookInfo:"TKL de ABS negro, cable fijo de goma de 1,5 m; RGB arcoíris (FRGB); 348x119x35 mm",price:25,priceX:1,size:"tkl",material:"abs",caseColor:"#1d1e21",sw:SWX("Mars Gaming","Switch rojo de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true,info:"Luz arcoíris de colores fijos (FRGB), no RGB por tecla."})],
  ["Mars Gaming","MK80 Blanco",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"tw"},lookInfo:"Versión blanca del MK80: TKL de ABS blanco, cable fijo; 348x119x35 mm",price:30,priceX:0,size:"tkl",material:"abs",caseColor:"#f1f1f1",sw:SWX("Mars Gaming","Switch rojo de serie"),theme:TH_GAME_W,themeName:"Blanco de serie",capMat:"ABS",floating:true,info:"Luz arcoíris de colores fijos (FRGB), no RGB por tecla."})],
  ["Newskill","Serike V2 TKL",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":"etuw"},lookInfo:"Placa superior de aluminio con cantos redondeados (el modelo completo los tiene biselados); rueda de volumen arriba a la derecha; USB-C extraíble en la esquina trasera izquierda; patas que abren hacia los lados con una i",price:87,priceX:1,size:"tklk",material:"alu",caseColor:"#1d1e21",sw:swOf("Newskill","NewSwitch Red"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",profile:"cherry",info:"Trae 8 keycaps azules de recambio y switches Violet y Green de prueba."})],
  ["Newskill","Serike V2 Ivory",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":"etuw"},lookInfo:"Versión Ivory (blanco/plata) del Serike V2 TKL: misma forma, USB-C en la esquina trasera izquierda, rueda de volumen arriba a la derecha",price:81,priceX:1,size:"100",material:"alu",caseColor:"#ececea",sw:swOf("Newskill","NewSwitch Red"),theme:TH_GAME_W,themeName:"Ivory de serie",capMat:"ABS",profile:"cherry",wrist:true})],
  ["Redragon","K552 Kumara",Object.assign({},GAME,{look:{"b":"arrows","bs":"printed","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"arrows","e":"auto","f":30,"a":0,"k":"bfituw"},lookInfo:"Caja sobresaliente encima de las flechas con la marca Redragon y los LEDs de Bloq Mayús/Bloq Despl; cable fijo saliendo por el centro de atrás; base metálica cubierta de ABS negro; alto 30 mm delante y 35 mm detrás (con ",price:40,priceX:0,size:"tkl",material:"alu",caseColor:"#1d1e21",sw:swOf("Outemu","Red"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",legendPos:"corner",floating:true,info:"También existe con luz roja o rainbow y switch Outemu Blue."})],
  ["Redragon","K617 Fizz",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":3,"k":"atw"},lookInfo:"60% con cable USB-C extraíble; edición blanco/gris en dos tonos; patas para 3°/8°",price:35,priceX:0,size:"60",material:"abs",caseColor:"#9a9ca0",sw:swOf("Outemu","Red"),theme:TH("#f1f1f1","#3a3b3f","#9a9ca0","#f1f1f1","#9a9ca0","#f1f1f1"),themeName:"Blanco y gris de serie",capMat:"ABS",legendPos:"corner"})],
  ["Redragon","K556 Devarajas",Object.assign({},GAME,{look:{"b":"arrows","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":"betw"},lookInfo:"Placas superior y laterales metálicas con cantos biselados pulidos y base de plástico; placa metálica con el logo Redragon encima de las flechas",price:60,priceX:0,size:"100",material:"alu",caseColor:"#2a2b2e",sw:swOf("Outemu","Brown"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",legendPos:"corner",floating:true})],
  ["Keychron","Q1 Pro",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":22.6,"a":5.2,"k":"aftuw"},lookInfo:"Carcasa CNC de aluminio pulido, anodizado y arenado; rueda de aluminio arriba a la derecha; selector de modo y selector Mac/Win junto al USB-C; 35,8 mm detrás (sin teclas); 1736 g",price:207,priceX:1,stab:"screw",size:"75k",material:"alu",caseColor:"#1f2023",sw:swOf("Keychron","K Pro Red"),theme:TH("#4b514f","#e8e8e8","#1d1e21","#e8e8e8","#7f9db5","#f1f1f1"),themeName:"Carbon Black de serie",profile:"ksa",capMat:"PBT",accEsc:true,accEnter:true,rgb:true}],
  ["Ajazz","AK820 Pro",{look:{"scr":"end","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"iw"},lookInfo:"Pantalla TFT pequeña (fecha, hora, batería, SO, conexión) y rueda metálica de volumen; carcasa de ABS; selectores Win/Mac y BT/2.4G en la base",price:60,priceX:0,size:"75s",material:"abs",caseColor:"#1f2023",sw:SWX("Ajazz","Gift (lineal)"),theme:TH("#d6d7d9","#1d1e21","#7d8086","#1d1e21","#e8b923","#1d1e21"),themeName:"Negro y gris de serie",profile:"oem",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,info:"Pantalla TFT de 0,85\" y rueda metálica."}],
  ["Keychron","K2",{look:{"b":"none","bs":"silver","bt":"","u":"sl","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":0,"a":0,"k":"btuw"},lookInfo:"USB-C y dos selectores (cable/off/BT y Win/Mac) en el lateral izquierdo; carcasa de plástico muy alta; marco lateral de aluminio opcional; patas de unos 9°",price:90,priceX:0,size:"75",material:"abs",caseColor:"#2b2b2d",sw:swOf("Keychron","K Pro Brown"),theme:TH("#3b3d40","#e6e6e6","#6b6e72","#e6e6e6","#e8642c","#f1f1f1"),themeName:"De serie (Esc y tecla de luz naranjas)",profile:"oem",capMat:"ABS",legStyle:"shine",accEsc:true,rgb:true,keyOv:{del:{cap:"#e8642c",leg:"#f1f1f1",txt:"Luz"}}}],
  ["Keychron","K8",{look:{"b":"none","bs":"silver","bt":"","u":"sl","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":35,"a":0,"k":"bftuw"},lookInfo:"TKL inalámbrico; 35 mm delante y 42 mm detrás con teclas; marco de plástico o aluminio",price:95,priceX:0,size:"tkl",material:"abs",caseColor:"#2b2b2d",sw:swOf("Keychron","K Pro Red"),theme:TH("#3b3d40","#e6e6e6","#6b6e72","#e6e6e6","#e8642c","#f1f1f1"),themeName:"De serie (Esc y tecla de luz naranjas)",profile:"oem",capMat:"ABS",legStyle:"shine",accEsc:true,rgb:true,keyOv:{pause:{cap:"#e8642c",leg:"#f1f1f1",txt:"Luz"}}}],
  ["Keychron","K6",{look:{"b":"none","bs":"silver","bt":"","u":"sl","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":30,"a":0,"k":"bftuw"},lookInfo:"65% inalámbrico con marco inferior inclinado; 30 mm delante y 37 mm detrás con teclas",price:85,priceX:0,size:"65",material:"abs",caseColor:"#2b2b2d",sw:swOf("Keychron","K Pro Red"),theme:TH("#3b3d40","#e6e6e6","#6b6e72","#e6e6e6","#e8642c","#f1f1f1"),themeName:"De serie (Esc y tecla de luz naranjas)",profile:"oem",capMat:"ABS",legStyle:"shine",accEsc:true,rgb:true,keyOv:{del:{cap:"#e8642c",leg:"#f1f1f1",txt:"Luz"}}}],
  ["Keychron","V1 (con rueda)",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":17.9,"a":3.5,"k":"abftuw"},lookInfo:"Carcasa de ABS, versión Frosted Black translúcida o Carbon Black opaca; rueda de aluminio arriba a la derecha; selector Mac/Win; 25,8 mm detrás (sin teclas); patas para 7,08° y 9,52°",price:100,priceX:0,stab:"screw",size:"75k",material:"abs",caseColor:"#1e1f22",sw:swOf("Keychron","K Pro Red"),theme:TH("#8c8f93","#f1f1f1","#1d1e21","#e8e8e8","#e5602a","#f1f1f1"),themeName:"Carbon Black de serie",profile:"osa",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,info:"Existe también en Frosted Black (carcasa translúcida ahumada)."}],
  ["Keychron","Q2",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":20,"a":6.5,"k":"abftuw"},lookInfo:"65% de aluminio CNC con rueda arriba a la derecha; selector Mac/Win; 33,8 mm detrás (sin teclas)",price:180,priceX:0,stab:"screw",size:"65k",material:"alu",caseColor:"#1f2023",sw:swOf("Keychron","K Pro Red"),theme:TH("#5d6064","#f1f1f1","#2a2b2e","#e8e8e8","#e5602a","#f1f1f1"),themeName:"Carbon Black (gris y negro)",profile:"osa",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,info:"Reparto exacto de colores sin confirmar."}],
  ["Ducky","One 3 Mini",{look:{"b":"space","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"biw"},lookInfo:"60% de plástico; logo Ducky en el frontal de la barra espaciadora; interruptores DIP para configurar; patas de varias alturas",price:125,priceX:0,size:"60",material:"abs",caseColor:"#1d1d1f",sw:swOf("Cherry","MX2A Red"),theme:TH_GAME,themeName:"Classic Black de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",rgb:true,info:"Logo de Ducky en el frontal de la barra; suele traer keycaps de colores sueltas."}],
  ["Ducky","One 3 SF",{look:{"b":"space","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"biuw"},lookInfo:"USB-C enrasado en la esquina trasera izquierda; logo Ducky en el frontal de la barra y 'Ducky One 3 SF' en el canto trasero; 4 interruptores DIP a la derecha; parte superior iridiscente con aspecto metálico; laterales de",price:139,priceX:1,size:"65",material:"abs",caseColor:"#1d1d1f",sw:swOf("Cherry","MX2A Brown"),theme:TH_GAME,themeName:"Classic Black de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",rgb:true}],
  ["Ducky","One 3 TKL",{look:{"b":"arrows","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"arrows","e":"auto","f":0,"a":0,"k":"biw"},lookInfo:"LEDs Num/Caps/Scroll entre los dos bloques de teclas con el logo 'Ducky One3' al lado; Esc con logo Ducky en relieve; teclas con laterales translúcidos (Aura); carcasa más baja que en modelos anteriores; dos juegos de pa",price:150,priceX:0,size:"tkl",material:"abs",caseColor:"#ececec",sw:swOf("Cherry","MX2A Red"),theme:TH_GAME_W,themeName:"Classic Pure White",profile:"cherry",capMat:"PBT",legStyle:"shine",rgb:true}],
  ["Ducky","One 3",{look:{"b":"space","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"bu"},lookInfo:"Datos de la One 3 SF (mismo diseño de chasis): carcasa de plástico de 4 piezas con acabado superior iridiscente y biseles pequeños; logo Ducky + 'One 3' en el borde trasero; 4 DIP switches en la base; dos pares de patas ",price:155,priceX:0,size:"100",material:"abs",caseColor:"#1d1d1f",sw:swOf("Cherry","MX2A Blue"),theme:TH_GAME,themeName:"Classic Black de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",rgb:true}],
  ["HyperX","Alloy Origins 60",Object.assign({},GAME,{look:{"b":"space","bs":"printed","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"b"},lookInfo:"Carcasa de aluminio negro mate; barra espaciadora ABS con aspecto 'mármol' de serie (se incluye otra con logo HyperX) y ESC alternativa con logo; patas plegables con 3 ángulos; ~296x105x37 mm.",price:90,priceX:1,size:"60",material:"alu",caseColor:"#1f2023",sw:SWX("HyperX","Red de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,info:"Funciones secundarias impresas en el frontal; trae barra espaciadora extra."})],
  ["HyperX","Alloy Origins Core",Object.assign({},GAME,{look:{"b":"arrows","bs":"black","bt":"","u":"right","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":3,"k":"abeu"},lookInfo:"Logo HyperX completo en negro brillante encima de las flechas y 'HX' en la barra espaciadora; placa superior y base negro mate; patas con 3 ángulos (3°, 7°, 11°).",price:80,priceX:0,size:"tkl",material:"alu",caseColor:"#1f2023",sw:SWX("HyperX","Red de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true})],
  ["SteelSeries","Apex Pro TKL",Object.assign({},GAME,{look:{"scr":"fr","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"bu"},lookInfo:"Casi sin marca en la carcasa: el logo sale en la pantalla OLED arriba a la derecha, con una rueda metálica pequeña de volumen y un botón play/pausa al lado; placa superior de aluminio anodizado negro rodeada de un aro de",price:235,priceX:1,size:"tklk",material:"alu",caseColor:"#26272a",sw:swOf("SteelSeries","OmniPoint 2.0"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,wrist:true,info:"Pantalla OLED y rueda arriba a la derecha."})],
  ["Wooting","60HE",Object.assign({},GAME,{look:{"b":"front","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":18,"a":0,"k":"bf"},lookInfo:"Logo W de Wooting estampado en el borde inferior frontal; carcasa de plástico negro texturizado con biseles finos y voladizo en laterales/trasera; borde trasero con ranuras; cinta amarilla a la izquierda; 4 pies amarillo",price:180,priceX:1,size:"60",material:"abs",caseColor:"#1b1b1d",sw:swOf("Wooting","Lekker L60"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",info:"Correa amarilla en el lateral izquierdo."})],
  ["Wooting","80HE",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Barra de 10 LEDs indicadores como elemento estrella; carcasa de plástico PCR (Black, Ghost y Frost translúcidas) o de aleación de zinc (Black, White, Raw plata); laterales con curvas, salientes y ángulos; placa blanca; r",price:190,priceX:1,size:"75",material:"abs",caseColor:"#1c1c1f",sw:swOf("Wooting","Lekker L60"),theme:TH_GAME,themeName:"PCR Black de serie",capMat:"PBT",info:"Placa blanca bajo las teclas y barra de luz."})],
  ["ASUS ROG","Azoth",Object.assign({},GAME,{look:{"scr":"frk","b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},lookInfo:"Bicolor gris y negro, tapa superior metálica y base de plástico con nervaduras; pantalla OLED multifunción y pequeño control de 3 vías en la esquina superior derecha; USB-C, selector BT/2.4 GHz y hueco del receptor en el",price:230,priceX:1,size:"75s",material:"alu",caseColor:"#2a2b2e",sw:SWX("ASUS ROG","NX Red de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",profile:"cherry",screen:"name",info:"OLED monocromo de 2\" y mando de tres posiciones."})],
  ["Epomaker","TH80 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":"ei"},lookInfo:"Knob metálico rojo perlado; carcasa curvada y fina, estética limpia sin logos llamativos; interruptor de encendido y hueco del dongle en la base; patas de dos alturas; keycaps MDA de 3 colores; 328x142x40 mm.",price:85,priceX:0,size:"75k",material:"abs",caseColor:"#e9e6df",sw:SWX("Epomaker","Budgerigar","T"),theme:TH("#ece8df","#2b2b2b","#9fa1a3","#2b2b2b","#e9b949","#2b2b2b"),themeName:"Theory de serie",profile:"mda",capMat:"PBT",accEsc:true,accEnter:true,spaceColor:"accent",rgb:true,info:"Rueda metálica roja nacarada."}],
  ["Epomaker","RT100",{look:{"scr":"top","b":"none","bs":"silver","bt":"","u":"sl","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"tu"},lookInfo:"Pantalla extraíble tipo 'mini TV' que se conecta a un USB-C en el lado izquierdo (ese hueco también guarda el dongle); knob de volumen de plástico con icono multicolor; selector de sistema arriba a la derecha; estilo ret",price:105,priceX:0,size:"98s",material:"abs",caseColor:"#d9d4c7",sw:SWX("Epomaker","Wisteria Linear"),theme:TH("#ebe6d8","#3a3a3a","#9c9890","#2b2b2b","#9c9890","#2b2b2b"),themeName:"Retro White de serie",profile:"mda",capMat:"PBT",rgb:true,info:"Mini pantalla tipo tele desmontable."}],
  ["AULA","F75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Colores Glacier Blue, Cedar Green, Thunder Black y Sea Salt Blue; knob/dial con modos Gaming/Office; patas traseras de 2 alturas; 322.7x143.2x43.1 mm.",price:65,priceX:0,size:"75k",material:"abs",caseColor:"#f0f0ee",sw:SWX("AULA","Reaper de serie"),theme:TH("#f1f1f1","#1d1e21","#8fb6d9","#1d1e21","#1d1e21","#f1f1f1"),themeName:"Glacier Blue de serie",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,rgb:true}],
  ["MonsGeek","FUN60 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"60% magnético (Hall effect) de MonsGeek/Akko: carcasa de ABS con placa de aluminio, tray mount, rapid trigger de 0,01 mm y 8K por cable; compatible con switches magnéticos Akko Glare/Windy, Gateron Jade y TTC.",price:47.59,priceX:0,size:"60",material:"abs",caseColor:"#1c1d20",
    sw:Object.assign(SWX("Akko","Glare (magnético) de serie","HE"),{force:40,travel:3.4,stem:"#f4f4f4",note:"Actuación 40±5 gf a 2,0 mm; 48 gf al fondo; carcasa PC/POM/PC."}),theme:TH("#232427","#e9e9ea","#232427","#e9e9ea","#232427","#e9e9ea"),themeName:"Negro side-printed de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,stab:"plate",
    info:"Keycaps PBT doble inyección con la leyenda en el frontal y retroiluminada. Desde 47,59 € (la versión ISO, 71,39 €).",
    vars:[{n:"Negro",c:"#1c1d20"},{n:"Blanco",c:"#ecebe8",caseColor:"#ecebe8",theme:TH("#f1f1ef","#3a3b3f","#f1f1ef","#3a3b3f","#f1f1ef","#3a3b3f"),themeName:"Blanco side-printed de serie"}]}],
  ["MonsGeek","FUN60 Ultra",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Versión de aluminio CNC anodizado negro del FUN60: TMR o HE, 8K también inalámbrico; la TMR admite además switches mecánicos de 5 pines.",price:76.15,priceX:0,size:"60",material:"alu",caseColor:"#232427",
    sw:Object.assign(SWX("Akko","Glare (magnético) de serie","HE"),{force:40,travel:3.4,stem:"#f4f4f4",note:"Actuación 40±5 gf a 2,0 mm."}),theme:TH("#232427","#e9e9ea","#232427","#e9e9ea","#232427","#e9e9ea"),themeName:"Negro side-printed de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,stab:"plate",info:"Precio en oferta 76,15 € (normal 95,19 €)."}],
  ["Gamakay","TK75 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Carcasa CNC de aluminio con 5 capas de espuma, gasket mount, rueda metálica arriba a la derecha; hot-swap de 3 y 5 pines; 4.000 mAh.",price:99,priceX:0,size:"75k",material:"alu",caseColor:"#ecebe8",
    sw:Object.assign(SWX("KTT","Hyacinth (prelubricado) de serie","L"),{stem:"#b39ddb"}),theme:TH("#f3f3f1","#4a4f60","#c9b8e8","#3d3a55","#8fb3e3","#24324d"),themeName:"Blanco, lila y azul de serie",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,stab:"plate",
    info:"Precio orientativo convertido de 86 £.",
    vars:[{n:"Blanco",c:"#ecebe8"},{n:"Negro",c:"#1f2023",caseColor:"#1f2023",theme:TH("#2b2c30","#d9dade","#1c1d20","#d9dade","#8a8d93","#1c1d20"),themeName:"Negro de serie"},{n:"Rosa",c:"#f2c4cf",caseColor:"#f2c4cf",theme:TH("#fbf4f5","#8c4a5c","#f2c4cf","#8c4a5c","#e58aa4","#ffffff"),themeName:"Rosa de serie"}]}],
  ["Gamakay","LK75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Tema espacial; rueda con pantalla OLED (hora, batería, imágenes/GIF), teclas rápidas a la derecha y hueco magnético para el dongle; top mount con placa de PC; 5.000 mAh; 847 g.",price:119,priceX:0,size:"75k",material:"abs",caseColor:"#1f2023",
    sw:Object.assign(SWX("Gamakay","Phoenix de serie","L"),{force:40,travel:3.3,stem:"#e8743b"}),theme:TH("#2a2d3a","#d9dce6","#454b62","#e9ebf2","#e8743b","#1f2023"),themeName:"Espacial de serie (aprox.)",profile:"mda",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,stab:"plate",
    info:"Colores aproximados del tema espacial. Precio orientativo convertido de 104 £."}],
  ["Royal Kludge","R75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% gasket con 5 capas de espuma, rueda metálica CNC desmontable y programable (QMK/VIA); hot-swap de 3 y 5 pines; trae 4 switches de repuesto.",price:60,priceX:0,size:"75k",material:"abs",caseColor:"#5c7aa6",
    sw:Object.assign(SWX("RK","Linear Cream de serie","L"),{stem:"#f3e7c8",housing:"m"}),theme:TH("#f1f0ec","#3d4f6e","#5c7aa6","#ffffff","#3d4f6e","#ffffff"),themeName:"Blue de serie (aprox.)",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,stab:"plate",
    info:"Colores aproximados. Precio orientativo convertido de 64,99 $.",
    vars:[{n:"Blue",c:"#5c7aa6"},{n:"Clay Green",c:"#9fae96",caseColor:"#9fae96",theme:TH("#f1f0ec","#4d5c46","#9fae96","#2f3a2b","#4d5c46","#ffffff"),themeName:"Clay Green de serie (aprox.)"}]}],
  ["AULA","F75 Max",{look:{"scr":"key","b":"back","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":20,"a":5,"k":"abfiu"},lookInfo:"Insignia metálica centrada en la trasera con nombre y logo; pantalla arriba a la derecha junto al knob brillante (ocupa el sitio de F13); ranura magnética para el dongle junto al USB izquierdo; LED pequeño junto a Bloq M",price:85,priceX:0,size:"75s",material:"abs",caseColor:"#1f2023",sw:SWX("AULA","Reaper de serie"),theme:TH("#8a8c90","#d0d2d5","#3a3b3f","#d0d2d5","#3a3b3f","#d0d2d5"),themeName:"Negro degradado de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,info:"Keycaps con la leyenda en el frontal (arriba lisas).",
    vars:[{n:"Negro side-printed",c:"#1f2023"},
      {n:"Blanco side-printed",c:"#ecebe8",caseColor:"#ecebe8",theme:TH("#f3f2ef","#55575c","#dddcd8","#55575c","#c9c8c4","#3d3e42"),themeName:"Blanco side-printed de serie"},
      {n:"Glacier Blue",c:"#a9c6e2",caseColor:"#ecebe8",theme:TH("#f1f1f1","#1d1e21","#8fb6d9","#1d1e21","#1d1e21","#f1f1f1"),themeName:"Glacier Blue de serie",legendPos:"corner"},
      {n:"Blanco y azul",c:"#3d6fcf",caseColor:"#ecebe8",theme:TH("#f3f3f1","#2a3550","#3d6fcf","#ffffff","#3d6fcf","#ffffff"),themeName:"Blanco y azul de serie",legendPos:"corner"}]}],
  ["Royal Kludge","RK61",{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"u"},lookInfo:"Colores negro y blanco con cable a juego; sin patas plegables, ángulo fijo ligero.",price:45,priceX:0,size:"60",material:"abs",caseColor:"#eeeeee",sw:SWX("Royal Kludge","Brown de serie","T"),theme:TH_GAME_W,themeName:"Blanco de serie",profile:"oem",capMat:"ABS",legStyle:"shine",floating:true,rgb:true,rgbMode:"solid",rgbColor:"#3d7bff",info:"La versión blanca trae luz azul de un color; la RGB es otra referencia."}],
  ["Royal Kludge","RK84",{look:{"b":"none","bs":"black","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Carcasa de plástico blanco con logo Royal Kludge negro; en la trasera USB-C + 2 USB-A; interruptor de encendido, selector BT/2.4 GHz y hueco del dongle en la base; patas magnéticas añadibles (+9.5 mm); ~44 mm de grosor; ",price:65,priceX:0,size:"75",material:"abs",caseColor:"#eeeeee",sw:SWX("Royal Kludge","Brown de serie","T"),theme:TH_GAME_W,themeName:"Blanco de serie",profile:"oem",capMat:"ABS",legStyle:"shine",rgb:true,info:"Marco superior desmontable."}],
  ["Logitech","G PRO X 60",Object.assign({},GAME,{look:{"b":"front","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":0,"a":0,"k":"bit"},lookInfo:"Logo 'PRO' moldeado en el borde frontal; sin bisel alrededor; ESC blanca con logo G plateado; rueda de volumen en el lateral izquierdo; interruptor de modo juego en el lateral derecho; en el borde superior botones con LE",price:145,priceX:1,size:"60",material:"abs",caseColor:"#1f2023",sw:SWX("Logitech","GX Optical Tactile","T"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,keyOv:{esc:{cap:"#f1f1f1",leg:"#a8acb2",txt:"G"}},info:"Esc blanca con logo G; rueda de volumen en el lateral izquierdo."})],
  ["Corsair","K100 RGB",Object.assign({},GAME,{look:{"b":"none","bs":"light","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"LightEdge de 44 zonas (barra de luz), logo de 'velas' iluminado, rueda de control iCUE de 8 zonas, 6 teclas G a la izquierda, teclas multimedia dedicadas, reposamuñecas y passthrough USB 2.0.",price:230,priceX:0,size:"100",material:"alu",caseColor:"#1f2023",sw:SWX("Corsair","OPX óptico de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,media:true,wrist:true,sideLight:true,info:"Rueda iCUE y 6 teclas G de macros a la izquierda (no representadas)."})],
  ["Razer","Huntsman V3 Pro TKL",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":"e"},lookInfo:"Placa superior de aluminio cepillado con bordes biselados; dial multifunción y dos botones negros arriba a la derecha; carcasa de plástico; reposamuñecas magnético de polipiel; 2 juegos de patas (3 ángulos).",price:211,priceX:1,size:"tklk",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Analog Optical"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,wrist:true})],
  ["Glorious","GMMK 3 Pro 75%",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},lookInfo:"Datos de la versión HE (mismo chasis): knob de volumen arriba a la derecha con un acento brillante muy reflectante al lado; en la trasera USB-C, selector macOS/Windows de 2 posiciones y selector de perfil de 3 posiciones",price:250,priceX:0,size:"75k",material:"alu",caseColor:"#1e1f22",sw:swOf("Glorious","Fox"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",sideLight:true})],
  ["Leopold","FC900R",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Carcasa negra de plástico grueso mate; canales de cable a ambos lados; 6 pies de goma (4 en la base y 2 en las patas); DIP switches hundidos en la base; la versión probada lleva keycaps amarillo/azul.",price:140,priceX:0,size:"100",material:"abs",caseColor:"#1f1f21",sw:swOf("Cherry","MX Brown"),theme:TH("#1d1e21","#e6e6e6","#1d1e21","#e6e6e6","#1d1e21","#e6e6e6"),themeName:"Negro de serie",profile:"oem",capMat:"PBT",info:"Sin retroiluminación. Switch Cherry a elegir al comprar."}],
  ["Leopold","FC750R",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"No he encontrado reseñas que describan su exterior.",price:130,priceX:0,size:"tkl",material:"abs",caseColor:"#1f1f21",sw:swOf("Cherry","MX Brown"),theme:TH("#1d1e21","#e6e6e6","#1d1e21","#e6e6e6","#1d1e21","#e6e6e6"),themeName:"Negro de serie",profile:"oem",capMat:"PBT",info:"Sin retroiluminación. Switch Cherry a elegir al comprar."}],
  ["Varmilo","VA87M",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"bi"},lookInfo:"Sin marca visible en la carcasa (solo pegatina en la base); carcasa de plástico con placa metálica y teclas muy empotradas; perfil bajo; puerto Mini-USB con canales para sacar el cable a izquierda, derecha o recto; leyen",price:140,priceX:0,size:"tkl",material:"abs",caseColor:"#2b2e36",sw:swOf("Cherry","MX Brown"),theme:TH("#c9cdd3","#2c3038","#4a4f59","#e3e6ea","#4f8f9a","#f1f1f1"),themeName:"Moonlight",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,spaceColor:"accent",rgb:true,rgbMode:"solid",rgbColor:"#ffffff",info:"Luz blanca. Hay muchos temas (Panda, Sakura…)."}],
  ["Krom","Kasic",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":30,"a":0,"k":"fu"},lookInfo:"Base y teclas negro brillante; márgenes de la base mínimos; flechas impresas en WASD; sin reposamuñecas; 425x135 mm, 770 g; con patas llega a 45 mm de altura.",price:30,priceX:1,size:"100",material:"abs",caseColor:"#1d1e21",sw:SWX("Krom","Rojo de serie (clon MX Red)"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true,info:"Luz arcoíris fija por zonas (no RGB por tecla)."})],
  ["Tempest","K20 Beast",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Negro o blanco, 68 teclas, 310x101x36 mm; según usuarios la barra espaciadora parpadea con batería baja.",price:35,priceX:1,size:"65",material:"abs",caseColor:"#1d1e21",sw:SWX("Tempest","Azul de serie","C"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true})],
  ["Trust","GXT 865 Asta",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Negro sobrio, casi todo de plástico; canal para el cable en la trasera; extractor de teclas integrado en la trasera; iluminación de color fijo por filas; 444x133x41 mm.",price:40,priceX:0,size:"100",material:"alu",caseColor:"#1d1e21",sw:swOf("Trust","GXT-RED"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true,rgbMode:"rows",info:"Luz fija por filas: blanco, rojo, naranja, verde, azul y morado."})],
  ["Keychron","Q1 HE",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},lookInfo:"Carcasa de aluminio 6063 sin patas plegables; knob metálico texturizado arriba a la derecha; en la trasera selector Windows/macOS y selector BT/cable/2.4 GHz; colores Carbon Black y Shell White.",price:200,priceX:1,stab:"screw",size:"75k",material:"alu",caseColor:"#1f2023",sw:swOf("Gateron","Double-Rail Magnetic Nebula"),theme:TH("#f1f1f1","#1d1e21","#1d1e21","#f1f1f1","#c8322f","#f1f1f1"),themeName:"Carbon Black de serie",profile:"osa",capMat:"PBT",accEsc:true,rgb:true,info:"Esc roja (trae una negra de recambio)."}],
  ["MonsGeek","M1W V3",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Carcasa de aluminio; knob 'flotante' separado de la carcasa para no rayarla; selector de sistema escondido bajo la tecla Bloq Mayús; 333x146x32.6 mm, ~1.9 kg; colores Dark Night, Lilac Purple y Moonlight White.",price:120,priceX:0,size:"75k",material:"alu",caseColor:"#2b2c2f",sw:swOf("Akko","V3 Piano Pro"),theme:TH("#2a2b2e","#f1f1f1","#1d1e21","#f1f1f1","#1d1e21","#f1f1f1"),themeName:"Dark Night de serie",profile:"oem",capMat:"PBT",rgb:true}],
  ["Corsair","K70 MAX",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Chasis de aluminio gris espacial chorreado con tapa superior grabada; rodillo multifunción con botón de silencio; teclas multimedia y botones dedicados de perfil, brillo y bloqueo de Windows; 442x166x39.2 mm.",price:200,priceX:0,size:"100",material:"alu",caseColor:"#55595f",sw:swOf("Corsair","MGX (magnético)"),theme:TH("#3a3d42","#d9d9d9","#3a3d42","#d9d9d9","#3a3d42","#d9d9d9"),themeName:"Steel Grey de serie",capMat:"PBT",floating:true,media:true,wrist:true})],
  ["Ajazz","AK680 MAX",{look:{"b":"br","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"esc","e":"round","f":20,"a":0,"k":"befiu"},lookInfo:"Placa con acabado cepillado brillante; marco de tres capas; USB-C empotrado; patas de dos etapas; 6 colores; 324x115x42.5 mm.",price:60,priceX:0,size:"65",material:"abs",caseColor:"#1f2023",sw:swOf("Ajazz","Magnético AK680 MAX"),theme:TH("#1d1e21","#cfd1d4","#1d1e21","#cfd1d4","#1d1e21","#cfd1d4"),themeName:"Negro de serie",profile:"oem",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,info:"Leyendas en el frontal que se iluminan con el RGB."}],
  ["NuPhy","Halo75 V2",{look:{"sh":"halo","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":21.1,"a":5,"k":""},lookInfo:"Barra de luz lateral por todo el borde; placa superior de aluminio con base ABS translúcida; insignia magnética intercambiable; selectores y hueco del dongle (con tapón de goma) en el borde superior; patas de 2 ángulos.",price:140,priceX:0,size:"75",material:"abs",caseColor:"#2a2b2e",sw:swOf("NuPhy","Raspberry (Gateron)"),theme:TH("#1d1e21","#e8e8e8","#3a3b3f","#e8e8e8","#3fb6b0","#1d1e21"),themeName:"Obsidian Black de serie",profile:"ksa",capMat:"PBT",accEsc:true,rgb:true,sideLight:true,keyOv:{enter:{cap:"#d9412f",leg:"#f1f1f1"},space:{cap:"#f0c43a",leg:"#1d1e21"}},info:"Esc turquesa, Enter rojo y espacio amarillo; halo de luz por el borde. Perfil real mSA (aquí KSA, el más parecido)."}],
  ["Razer","Huntsman V3 Pro Mini",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":"e"},lookInfo:"Cubierta superior de aluminio 5052 cepillado negro (hace de plate) con bordes biselados; base de plástico con bordes metidos hacia dentro; USB-C en el borde trasero, muy hundido en un túnel; logo serigrafiado solo en la ",price:165,priceX:0,size:"60",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Analog Optical"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT"})],
  ["Yunzii","AL71 (68%)",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},lookInfo:"Carcasa CNC de aluminio pesada; dos ventanas laterales por las que sale la luz RGB; hueco del dongle junto a 2 selectores (conexión y Mac/PC) y el USB-C; colores plata, negro, rojo, rosa, morado, verde y azul; 310x100x38",price:90,priceX:0,size:"65",material:"alu",caseColor:"#2a2b2d",sw:SWX("Yunzii","Crystal White de serie"),theme:TH("#1d1e21","#f1f1f1","#1d1e21","#f1f1f1","#1d1e21","#f1f1f1"),themeName:"Negro de serie",profile:"cherry",capMat:"PBT",rgb:true,sideLight:true,info:"Barras de luz translúcidas en los laterales."}],
  ["Newskill","Gungnyr TKL Pro",Object.assign({},GAME,{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"arrows","e":"sharp","f":0,"a":0,"k":"ei"},lookInfo:"Chasis de ABS con bordes finos; iluminación RGB perimetral en todo el contorno salvo el frente; LEDs de Bloq Mayús, Bloq Despl y bloqueo de Windows bajo el bloque de navegación; reposamuñecas magnético acolchado de polip",price:112,priceX:1,size:"tkl",material:"abs",caseColor:"#1d1e21",sw:SWX("Newskill","Gateron Red óptico"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",sideLight:true,wrist:true,info:"Tira RGB por el contorno y reposamuñecas con luz."})],
  ["GravaStar","Mercury K1 Pro",{look:{"sh":"skel","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":6,"k":""},lookInfo:"Exoesqueleto de aleación de aluminio con el marco 'esqueleto' y las patas 'alien' traseras que lo distinguen; 75% de 79 teclas + rueda; doble sistema RGB independiente; pieza decorativa con el logo GravaStar encima de la flecha derecha (también iluminada); tri-modo (cable, BT y 2,4 GHz). 415 × 178,6 × 57,6 mm, 1,18 kg.",price:150,priceX:0,size:"75k",material:"alu",caseColor:"#232326",
    sw:Object.assign(SWX("GravaStar x Kailh","Speedy Mint de serie","L"),{force:45,pre:1.2,travel:3.5,stem:"#7fe0c0",note:"Lineal 45 gf, pre-recorrido 1,2 mm; diseñado con Kailh para la serie Mercury."}),theme:TH("#2a2b2f","#e8e8e8","#3a3b40","#ff7a2f","#ff7a2f","#1d1d1f"),themeName:"Galaxy Black de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"Precio de lanzamiento 149 $ (≈ 150 €; en Europa varía según tienda y acabado).",
    vars:[{n:"Galaxy Black",c:"#232326"},{n:"Cement Gray",c:"#8b8c8e",caseColor:"#7c7d80",theme:TH("#a7a8aa","#2a2b2e","#8b8c8e","#2a2b2e","#3a3b3f","#e9e9ea"),themeName:"Cement Gray de serie"},{n:"Battle-Worn Yellow",c:"#d8b23a",caseColor:"#c9a53a",theme:TH("#2a2b2f","#e9c64a","#d8b23a","#1d1d1f","#d8b23a","#1d1d1f"),themeName:"Battle-Worn Yellow de serie"},{n:"Interstellar Silver",c:"#c9cacc",caseColor:"#c9cacc",theme:TH("#e9e9ea","#2a2b2e","#bfc1c4","#2a2b2e","#5a5c61","#e9e9ea"),themeName:"Interstellar Silver de serie"}]}],
  ["GravaStar","Mercury K1",{look:{"sh":"skel2","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":6,"k":""},lookInfo:"Exoesqueleto de aluminio con curvas (sin las patas del K1 Pro), 75% de 79 teclas + rueda, gasket y hot-swap; doble RGB independiente; batería de 8000 mAh; tri-modo.",price:130,priceX:0,size:"75k",material:"alu",caseColor:"#26272b",
    sw:Object.assign(SWX("GravaStar x Kailh","Cherry Pink de serie","L"),{force:40,pre:1.5,travel:3.5,stem:"#f2a7c1",note:"Lineal 40 gf de actuación con 1,5 mm de pre-recorrido."}),theme:TH("#2c2d31","#e9e9ea","#47484d","#e9e9ea","#8a8c92","#1d1e21"),themeName:"Gradient Black de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"Keycaps PBT de doble inyección. Precio de lanzamiento 129 $ / 129 £ (≈ 130 €).",
    vars:[{n:"Gradient Black",c:"#26272b"},{n:"Pink",c:"#f2b8c9",caseColor:"#f2c9d6",theme:TH("#fbe3ea","#b9566f","#f2b8c9","#7a2f45","#e58aa5","#ffffff"),themeName:"Pink de serie"}]}],
  ["ATK","68 V2",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":""},lookInfo:"65% magnético (Hall effect) de 68 teclas con carcasa CNC de aluminio, tray mount con placa de aluminio, silicona y espuma Poron; 8000 Hz y rapid trigger de 0,01 mm.",price:100,priceX:0,size:"65",material:"alu",caseColor:"#202125",
    sw:Object.assign(SWX("ATK","Gateron Jade (personalizado) de serie","HE"),{force:null,travel:3.5,stem:"#7fd1b0",note:"Magnético lineal con actuación ajustable; versión personalizada del Gateron Jade."}),theme:TH("#24252a","#e9e9ea","#24252a","#ff8a3d","#ff8a3d","#24252a"),themeName:"Negro y naranja de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"Precio en la tienda oficial 89,98–109,98 $ (≈ 90–100 €).",
    vars:[{n:"Negro y naranja",c:"#202125"},{n:"Blanco y azul",c:"#e9ecf0",caseColor:"#eceef1",theme:TH("#f2f3f5","#2c4a8a","#5b8ad8","#ffffff","#5b8ad8","#ffffff"),themeName:"Blanco y azul de serie"}]}],
  ["ATK","RS6 Ultra",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":""},lookInfo:"65% magnético de 68 teclas con carcasa de aluminio; rapid trigger ajustable en pasos de 0,001 mm, 8K de polling; hot-swap para switches magnéticos.",price:210,priceX:0,size:"65",material:"alu",caseColor:"#1e1f23",
    sw:Object.assign(SWX("TTC","RGB Magneto de serie","HE"),{force:null,travel:3.5,stem:"#e8e8e8",note:"Magnético lineal TTC con difusor para RGB."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"229,99 $ en Newegg (≈ 210 €)."}],
  ["ATK","Edge 75 HE",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"diamond","f":0,"a":6,"k":""},lookInfo:"75% de 82 teclas con carcasa CNC de aluminio, chaflanes pulidos de alto brillo y acabado por electroforesis; estructura gasket con montaje rápido por 'ball-catch'; 8K de polling y 32 kHz de escaneo; rapid trigger 0,005–3,3 mm.",price:161.95,priceX:1,size:"75",material:"ecoat",caseColor:"#1c1d21",
    sw:Object.assign(SWX("TTC","RGB Magneto de serie","HE"),{force:null,travel:3.5,stem:"#e8e8e8",note:"Magnético lineal TTC."}),theme:TH_GAME,themeName:"Obsidian Black de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"161,95 € en la tienda europea de ATK (112,95 € en oferta).",
    vars:[{n:"Obsidian Black",c:"#1c1d21"},{n:"Skyline White",c:"#eeeff1",caseColor:"#eeeff1",theme:TH_GAME_W,themeName:"Skyline White de serie"}]}],
  ["8BitDo","Retro Mechanical Keyboard",{look:{"sh":"retro","b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":""},lookInfo:"Inspirado en la NES/Famicom: carcasa de plástico con placa de aluminio, LED de encendido clásico, patas plegables magnéticas y dos 'Super Buttons' gigantes programables aparte. PCB hot-swap; Bluetooth, 2,4 GHz y cable.",price:99.99,priceX:1,size:"tkl",material:"abs",caseColor:"#c9c6be",
    sw:Object.assign({},swOf("Kailh","Box White"),{name:"Box White V2 de serie",stock:1}),theme:TH("#e3e0d8","#3b3a3c","#3b3a3c","#e3e0d8","#c8242c","#ffffff"),themeName:"N Edition de serie",profile:"mda",capMat:"PBT",rgb:false,
    info:"Keycaps PBT sublimadas de altura tipo MDA. 99,99 € en Amazon (Alemania).",
    vars:[{n:"N Edition",c:"#c9c6be"},{n:"Fami Edition",c:"#efe6d2",caseColor:"#efe6d2",theme:TH("#f4ecdb","#7a1f24","#9c2a2f","#f4ecdb","#d4a43a","#3a2a1a"),themeName:"Fami Edition de serie"}]}],
  ["8BitDo","Retro 108",{look:{"sh":"retro","b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":""},lookInfo:"Versión completa (108 teclas con numérico) del teclado retro de 8BitDo: placa de aluminio, PCB hot-swap, LED de encendido clásico, patas plegables magnéticas, atajos de Windows, calculadora y bloqueo de Fn; compatible con los Super Buttons.",price:124.90,priceX:1,size:"100",material:"abs",caseColor:"#c9c6be",
    sw:Object.assign({},swOf("Kailh","Box White"),{name:"Box White V2 de serie",stock:1}),theme:TH("#e3e0d8","#3b3a3c","#3b3a3c","#e3e0d8","#c8242c","#ffffff"),themeName:"N Edition de serie",profile:"mda",capMat:"PBT",rgb:false,
    info:"Unos 200 h de batería. Desde 124,90 € (comparador Geizhals).",
    vars:[{n:"N Edition",c:"#c9c6be"},{n:"Fami Edition",c:"#efe6d2",caseColor:"#efe6d2",theme:TH("#f4ecdb","#7a1f24","#9c2a2f","#f4ecdb","#d4a43a","#3a2a1a"),themeName:"Fami Edition de serie"}]}],
  ["Qwertykeys","Evo80",{look:{"sh":"evo","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":7,"k":"w"},lookInfo:"TKL con fila F13, montaje leaf-spring gasket, carcasa de aluminio 6063 con acento de acero SUS304 en la trasera, 7° de inclinación, 357 × 136,4 mm y 1,9 kg; PCB hot-swap flex-cut de 1,2 mm, tri-modo y VIA.",price:185,priceX:0,size:"tkl",material:"alu",caseColor:"#2a2b2f",
    sw:SWX("Qwertykeys","Azure lineal de serie","L"),theme:TH("#2f3034","#e8e8e8","#4a4b50","#e8e8e8","#7aa7d9","#1d1e21"),themeName:"Ink de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"screw",
    info:"Desde 169 $ (≈ 185 € en Europa con IVA).",
    vars:[{n:"Ink",c:"#2a2b2f"},{n:"Tyrian",c:"#5b2a5e",caseColor:"#5b2a5e",theme:TH("#ece6ee","#4a2550","#5b2a5e","#ece6ee","#c9a0d6","#2a1630"),themeName:"Tyrian de serie"},{n:"Sandgold",c:"#cbb58c",caseColor:"#cbb58c",theme:TH("#f1ebdd","#5a4a2e","#cbb58c","#3a2f1c","#3a2f1c","#f1ebdd"),themeName:"Sandgold de serie"}]}],
  ["Evoworks","Evo75",{look:{"sh":"evo75","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":8,"k":"w"},lookInfo:"75% de 80 teclas, montaje 'butterfly' leaf-spring sin tornillos (ball-catch y conectores magnéticos), carcasa CNC de aluminio 6063 con peso de acero inoxidable, 8° de inclinación, ~2 kg, dos baterías de 4000 mAh.",price:179.99,priceX:1,size:"75",material:"alu",caseColor:"#3a3c47",
    sw:SWX("Qwertykeys","Neo Amber de serie","L"),theme:TH("#e9e6ef","#3a3c47","#3a3c47","#e9e6ef","#8c7bd9","#ffffff"),themeName:"Nebula de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"screw",
    info:"Keycaps PBT sublimadas por 5 caras de 1,7 mm. 179,99 € (precio europeo del análisis de Igor's Lab)."}],
  ["IQUNIX","EZ80",{look:{"sh":"rails","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":6,"k":""},lookInfo:"TKL magnético (Hall effect) con carcasa CNC de aluminio, gasket y placa de aluminio; 8 kHz de polling y rapid trigger desde 0,005 mm; solo por cable. Versión Dark Side RS con otro acabado.",price:250,priceX:0,size:"tkl",material:"alu",caseColor:"#1f2024",
    sw:Object.assign({},swOf("Gateron","Magnetic Jade Pro"),{name:"Magnetic Jade Pro de serie",stock:1}),theme:TH("#f1f2f4","#2a4a8a","#1f2024","#e8e8e8","#3a6fd8","#ffffff"),themeName:"Negro y azul de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"269 $ con Gateron Jade Pro, 289 $ con los X Magnetic (≈ 250–270 €).",
    vars:[{n:"Negro y azul",c:"#1f2024"},{n:"Dark Side RS",c:"#2b2b30",caseColor:"#2b2b30",theme:TH("#2b2b30","#e05a3a","#2b2b30","#e8e8e8","#e05a3a","#1b1b1e"),themeName:"Dark Side RS de serie"}]}],
  ["IQUNIX","ZX75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":6,"k":""},lookInfo:"75% de 81 teclas con rueda de volumen, carcasa de aluminio, hot-swap, tri-modo (BT 5.1, 2,4 GHz y cable) y RGB; diseños como Gravity Wave o Dark Side RS.",price:235,priceX:0,size:"75k",material:"alu",caseColor:"#2b3a4f",
    sw:Object.assign({},swOf("TTC","Gold Pink")||{},{name:"Speed Silver de serie",brand:"TTC",type:"L",force:null,pre:null,travel:3.5,stem:"#c0c0c0",stock:1,note:"Lineal rápido de TTC (también con Jasper)."}),theme:TH("#eef1f5","#2b3a4f","#5c7ea8","#ffffff","#d96a4a","#ffffff"),themeName:"Gravity Wave de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"259,99 $ en Newegg (≈ 235 €)."}],
];
const KITS=[{"b":"Zuoya","m":"GMK67 (V2 VIA)","lay":"65+knob","keys":67,"size":"65k","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#1c1c1e"],["White","#f2f2f0"],["Sky Blue","#9cc9e6"],["Purple","#9b8ac4"],["Green","#9cc59a"],["Red","#c8433d"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":3000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (V2); V1 = software propio","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":"propios","type":"plate","lube":true},"foam":["gaskets de Poron","espuma de carcasa"],"price":55.0,"cur":"€","note":"El barebone más barato y popular de AliExpress: 65% con rueda, tri-modo y VIA en la V2 por unos 40-65 €.","src":["https://www.thockking.com/products/gmk67-v2-65-wireless-qmk-mechanical-keyboard","https://www.whatgeek.com/collections/keyboards-for-pc-mac/products/zuoya-gmk67-gasket-triple-mode-gaming-keyboard-diy-kit"],"v":1,"px":0,"pb":"Zuoya GMK67 barebone ~59 $ en tiendas; AliExpress oficial UE ~50-60 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"tw"},"det":"Carcasa de ABS sin tornillos, encajada a presión; knob rotatorio con muesca en la zona superior derecha; switch Win/Mac en la parte trasera del borde superior; patas de goma ajustables; 38x14x4 cm."},
{"b":"Zuoya","m":"GMK81","lay":"75+screen","keys":79,"size":"75s","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#1c1c1e"],["White","#f2f2f0"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":3000,"knob":false,"screen":true,"rgb":"per-key","fw":"VIA","ang":null,"kg":0.87,"front":null,"stab":{"inc":true,"brand":"propios","type":"screw","lube":true},"foam":["Poron en placa","IXPE bajo switches","silicona inferior","espuma de carcasa"],"price":70.0,"cur":"€","note":"75% con pantalla LCD personalizable y VIA, sin rueda física. No existe un 'GMK80': el más parecido es este.","src":["https://www.thockking.com/products/gmk81-75-tri-mode-wireless-mechanical-keyboard-lcd","https://www.whatgeek.com/en-gb/products/zuoya-gmk81-via-supported-gasket-wireless-diy-kit","https://keeb-finder.com/keyboards/compare/zuoya-gmk81-via-supported-gasket-wireless-diy-kit-vs-zuoya-gmk87-gasket-wireless-diy-kit"],"v":1,"px":0,"pb":"WhatGeek 75,99 $ (PVP 99,99 $, agotado); en UE ~65-75 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"","scr":"fr"},"det":"Kit gasket con pantalla LED personalizable (según review de cliente); carcasa de plástico; ubicación de pantalla/puerto no descrita."},
{"b":"Zuoya","m":"GMK87","lay":"TKL+knob","keys":85,"size":"tklk","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#1c1c1e"],["White","#f2f2f0"],["Toffee","#a47551"],["Pastel Green","#b5d8b0"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":3000,"knob":true,"screen":true,"rgb":"per-key","fw":"VIA (wired/2.4G only)","ang":null,"kg":0.96,"front":null,"stab":{"inc":true,"brand":"propios","type":"screw","lube":true},"foam":["espuma sándwich","IXPE bajo switches","espuma de carcasa","tiras gasket"],"price":72.0,"cur":"€","note":"TKL económico con pantalla TFT (GIFs, hora, batería) y rueda metálica; el clásico 'TKL con pantalla' de AliExpress.","src":["https://www.thockking.com/products/gmk87-tkl-80-tri-mode-wireless-mechanical-keyboard","https://auth.kineticlabs.com/products/gmk87-keyboard","https://manuals.plus/asin/B0DY1MY83R","https://keeb-finder.com/keyboards/compare/zuoya-gmk81-via-supported-gasket-wireless-diy-kit-vs-zuoya-gmk87-gasket-wireless-diy-kit"],"v":1,"px":0,"pb":"estimado por serie Zuoya GMK81 (~75 $)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"iw","scr":"fr"},"det":"Carcasa de ABS; pantalla TFT-LCD (muestra modo, batería e imágenes) junto a un knob arriba a la derecha; el manual habla de interruptores de 3 posiciones para modo (USB/BT y 2.4G), posición física no clara. 'indicators' = estado en la pantalla."},
{"b":"Weikav","m":"Nut65","lay":"65","keys":67,"size":"65","mat":"alu","matN":"aluminium","fin":"bead-blasted (220 grit) anodized","col":[["Silver","#c9c9c9"],["Black","#232323"],["Cream","#efe6d2"],["Red","#b5322e"],["Teal","#2f8f8a"],["Pink","#f0bfc8"]],"mount":"gasket","plates":["FR4"],"hs":"5-pin","leds":"LEDs sur","flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":6000,"knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":["Poron en placa","IXPE bajo switches","lámina PET","espuma de alta densidad","tiras de silicona"],"price":88.0,"cur":"€","note":"Aluminio CNC 6063 con barra de luz RGB reactiva y apertura sin tornillos; PCB de 1,2 mm con flex cuts o de 1,6 mm rígida a elegir.","src":["https://lumekeebs.com/products/weikav-nut65-wireless-mechanical-keyboard-barebone","https://www.ozokeyboards.com/products/weikav-nut65-mechanical-keyboard-barebone-kit"],"v":1,"px":0,"pb":"Lumekeebs UK 76 £ IVA incl. (~88 €)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"colored","t":0,"ind":"none","e":"auto","f":0,"a":3,"k":"atw"},"det":"Barra de luz RGB de 4 segmentos en el frontal; aluminio CNC 6063 esmerilado; trasera con placa anodizada, piezas decorativas, parches metálicos y compartimento para el receptor; siliconas anti-golpe en las 4 esquinas; 314x113x19.5 mm; modos por Fn (sin switche"},
{"b":"Weikav","m":"Lucky65 V3","lay":"65","keys":67,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / e-coat","col":[["Black","#1f1f1f"],["Silver","#c8c8c8"],["Red","#b3312c"],["Milky White","#f4f1ea"],["Cool White","#eef1f4"],["Milk Powder","#f3d9d6"],["Transparent Black","#3a3a3a"]],"mount":"gasket","plates":["FR4"],"hs":"5-pin","leds":"LEDs sur","flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":7,"kg":1.2,"front":20.5,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":["Poron","IXPE bajo switches","EPDM en carcasa","lámina PET"],"price":85.0,"cur":"€","note":"La V3 es la versión actual del Lucky65 (la V2 añadió apertura sin tornillos y compartimento magnético para el receptor); de los 65% de aluminio con mejor relación calidad-precio.","src":["https://www.ozokeyboards.com/products/weikav-lucky65-v3-65-wireless-mechanical-keyboard","https://keebtalk.com/t/in-stock-lucky65-v2-via-qmk-support-screwless-structure-magnetic-receiver-compartment/21398"],"v":1,"px":0,"pb":"kit ~85 $ (Velocifire vía keeb-finder); 105 € parece alto","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"large","wf":"mirror","t":1,"ind":"none","e":"auto","f":20.5,"a":7,"k":"afw"},"det":"Aluminio CNC 6063 con peso trasero tipo 'cristal' grande con logo; ball-catch; colores rojo, plata, crema, rosa, negro y blanco."},
{"b":"Weikav","m":"Nut75","lay":"75+knob","keys":null,"size":"75k","mat":"alu","matN":"aluminium","fin":"bead-blasted (220 grit) anodized","col":[["Black","#232323"],["Silver","#c9c9c9"],["Ice Blue","#bcd9ea"],["Orange","#e07a2e"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":10000,"knob":true,"screen":false,"rgb":"side light","fw":"driver web propio (sin VIA; solo cable y 2,4 GHz)","ang":null,"kg":1.575,"front":19,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":["5 capas de espuma (Poron/IXPE)"],"price":120.0,"cur":"€","note":"75% de aluminio con rodillo de volumen, barras de luz RGB reactivas a la música, trasera de cristal templado o 'chiseled wave' y polling de 8 kHz. Batería de 10000 mAh (5000 mAh en la versión Black Glass); peso 1,575 kg según tienda (no aclara si montado).","src":["https://milktooth.com/products/weikav-nut75-black-glass","https://lumekeebs.com/products/weikav-nut75-mechanical-keyboard","https://www.ozokeyboards.com/products/nut75-75-custom-mechanical-keyboard","https://keeb-finder.com/keyboards/weikave-nut-75-barebones-keyboard-kit"],"v":1,"px":0,"pb":"129 $ escalado con la relación precio UE/USD del Nut65","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"glass","wf":"mirror","t":1,"ind":"none","e":"auto","f":19,"a":0,"k":"w"},"det":"Aluminio CNC 6063 anodizado/chorreado; trasera de cristal templado (variantes silver/ice blue/black glass); rueda metálica de volumen (roller) en lugar de knob; ball-catch + pogo pins."},
{"b":"MonsGeek","m":"M1 V5 VIA","lay":"75+knob","keys":82,"size":"75k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Dark Night","#2a2b2e"],["Moonlight White","#d9dade"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":1.75,"front":null,"stab":{"inc":true,"brand":"Akko/MonsGeek (TPU double-shot)","type":"plate","lube":true},"foam":["Poron en placa","IXPE bajo switches","espuma de carcasa"],"price":142.79,"cur":"€","note":"El 75% de aluminio de referencia en presupuesto, ahora tri-modo con 8000 mAh y VIA; trae stabs de placa montados y además un juego screw-in.","src":["https://akkogear.eu/products/monsgeek-m1-v5-via-diy-kit","https://monsgeek.eu/de/products/monsgeek-m1-v5-via-custom-mechanical-keyboard","https://mkbguide.com/blog/best-chinese-custom-keyboard-kits"],"v":1,"px":1,"pb":"monsgeek.eu/akkogear.eu DIY Kit, IVA incl. (versión US Series en oferta 71,39 €)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":6,"k":"abt"},"det":"Aluminio con pintura mate en spray; knob grande arriba a la derecha; biseles finos; sin patas; switch Mac/Win oculto bajo la tecla Caps Lock; sin branding visible."},
{"b":"MonsGeek","m":"M1W V3","lay":"75+knob","keys":82,"size":"75k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Dark Night","#2a2b2e"],["Moonlight White","#d9dade"],["Lilac Purple","#b9a6d6"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":6000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio (MonsGeek Cloud Driver); VIA en versión 'M1W V3 VIA'","ang":null,"kg":1.85,"front":null,"stab":{"inc":true,"brand":"MonsGeek (purple) + TPU double-shot extra","type":"plate","lube":true},"foam":["Poron en placa","IXPE bajo switches","Poron en carcasa"],"price":118.99,"cur":"€","note":"Versión inalámbrica del M1 con 6000 mAh; incluye cinta y almohadillas de teflón para el Force Break mod.","src":["https://monsgeek.eu/products/monsgeek-m1w-v3-diy-kit","https://monsgeek.eu/products/monsgeek-m1w-v3-via"],"v":1,"px":1,"pb":"monsgeek.eu M1W V3 DIY Kit desde 118,99 € IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},"det":"Aluminio; knob 'flotante' (no toca la carcasa) arriba a la derecha; switch de sistema de 3 posiciones bajo la tecla Caps; 335x146 mm."},
{"b":"MonsGeek","m":"M3W","lay":"TKL","keys":87,"size":"tkl","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#232323"],["Silver","#cfcfcf"],["Purple","#a58fcf"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":6000,"knob":false,"screen":false,"rgb":"per-key","fw":"software propio (MonsGeek Driver)","ang":null,"kg":2,"front":null,"stab":{"inc":true,"brand":"Akko","type":"screw","lube":true},"foam":["espuma de placa","espuma de carcasa","IXPE bajo switches"],"price":154.69,"cur":"€","note":"TKL de aluminio de 2 kg con stabs screw-in Akko (vienen sin montar) y PCB de 1,2 mm; ojo, sin VIA.","src":["https://monsgeek.eu/products/monsgeek-m3w-diy-kit","https://pccasegear.com/products/65611/monsgeek-m3w-hot-swappable-barebone-keyboard-silver"],"v":1,"px":1,"pb":"monsgeek.eu M3W DIY Kit, IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},"det":"TKL de aluminio CNC (negro, plata, morado) con acento dorado; switch Mac/Win bajo la tecla Caps; 366x146x34 mm."},
{"b":"MonsGeek","m":"M5W","lay":"100","keys":108,"size":"100","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#232323"],["Silver","#cfcfcf"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":6000,"knob":false,"screen":false,"rgb":"per-key","fw":"software propio (MonsGeek Driver)","ang":null,"kg":2.4,"front":null,"stab":{"inc":true,"brand":"MonsGeek + extra screw-in set","type":"plate","lube":true},"foam":["Poron en placa","Poron en carcasa","IXPE bajo switches"],"price":161.83,"cur":"€","note":"Uno de los pocos barebones 100% de aluminio asequibles (2,4 kg); figura como descatalogado en la tienda EU.","src":["https://monsgeek.eu/products/monsgeek-m5w-keyboard-diy-kit","https://www.monsgeek.com/blog/monsgeek-m5ampm5w-series-a-heavyweight-full-sized-barebones-keyboard-for-customization/"],"v":1,"px":1,"pb":"monsgeek.eu M5W DIY Kit desde 161,83 € IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"tr","e":"auto","f":0,"a":0,"k":"it"},"det":"100% de aluminio; 3 LEDs laterales (Num, Caps, batería baja) sobre el bloque numérico; modos por Fn."},
{"b":"MonsGeek","m":"M7W","lay":"65","keys":68,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#232323"],["Silver","#cfcfcf"],["Purple","#a58fcf"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":5000,"knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":1.65,"front":null,"stab":{"inc":true,"brand":"MonsGeek Purple V2 + TPU double-shot extra","type":"plate","lube":true},"foam":["Poron en placa","IXPE bajo switches","espuma de carcasa","lámina PET"],"price":142.79,"cur":"€","note":"65% de aluminio con VIA y 5000 mAh; la tienda lo etiqueta como '65% Alice' pero es un 65% normal de 68 teclas.","src":["https://monsgeek.eu/products/monsgeek-m7w-diy-kit","https://www.whatgeek.com/en-gb/products/monsgeek-m7w-aluminum-cnc-wireless-diy-kit"],"v":1,"px":1,"pb":"monsgeek.eu M7W DIY Kit, IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},"det":"65% de aluminio (morado, negro, plata) con acento dorado; switch de sistema de 3 posiciones bajo la tecla Caps."},
{"b":"Akko","m":"MOD007 V3","lay":"65+knob","keys":67,"size":"65k","mat":"alu","matN":"aluminium","fin":"anodized / e-coat","col":[["White","#f2f2f0"],["Space Gray","#5a5b63"]],"mount":"gasket","plates":["PC","FR4"],"hs":"5-pin","leds":"sin LEDs","flex":true,"conn":"cable","bat":"n/a","knob":true,"screen":false,"rgb":"none","fw":"VIA","ang":null,"kg":1.9,"front":null,"stab":{"inc":true,"brand":"Akko (POM housing, POM+TPU stems)","type":"plate","lube":true},"foam":["Poron en placa","Poron en carcasa","silicona"],"price":184.44,"cur":"€","note":"MOD007 V3: 65% de aluminio solo por cable, sin RGB, PCB ENIG con flex cuts por tecla, encoder ya soldado y placas PC + FR4 incluidas; admite también stabs screw-in.","src":["https://pccasegear.com/products/65610/akko-mod007-v3-via-hot-swappable-barebone-keyboard-white","https://akkogear.eu/collections/metal-diy-barebone-kit","https://akkogear.eu/es/products/mod-007-v3-via-diy-kit"],"v":1,"px":1,"pb":"akkogear.de MOD007 V3 VIA DIY Kit 178,49–184,44 € IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":5,"k":"aw"},"det":"Aluminio CNC, anodizado tricolor; knob clicable arriba a la derecha; peso de aluminio personalizado con grabado; 333x141x33 mm; sin patas."},
{"b":"Leobog","m":"Hi75","lay":"75+knob","keys":81,"size":"75k","mat":"alu","matN":"aluminium","fin":"powder coat","col":[["Black","#232323"],["Milk Tea","#d8c3a5"],["White","#f2f2f0"],["Silver","#c9c9c9"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":true,"conn":"cable","bat":"n/a","knob":true,"screen":false,"rgb":"per-key","fw":"software propio (driver LEOBOG, sin VIA)","ang":null,"kg":1.23,"front":21,"stab":{"inc":true,"brand":"propios","type":"plate","lube":true},"foam":[],"price":59.0,"cur":"€","note":"El 75% de aluminio (fundido, no CNC) más barato del mercado, solo cable; peso 1,23 kg montado según reseña. Si se quiere inalámbrico existe el Hi75C Pro.","src":["https://www.thockking.com/products/leobog-hi75-wireless-75-mechanical-keyboard","https://www.ozokeyboards.com/products/leobog-hi75c-aluminum-gasket-mount-keyboard-barebone-kit","https://aphnetworks.com/reviews/leobog-hi75","https://aphnetworks.com/reviews/leobog-hi75/2"],"v":1,"px":0,"pb":"Hi75 barebone PVP 54 $ en Amazon US (oferta 46 $); ~55-60 € en UE","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":21,"a":0,"k":""},"det":"Aluminio pintado; incluye pegatinas metálicas para la marca LEOBOG, el puerto USB-C y los indicadores de luz (las pega el usuario); 330x135x45 mm."},
{"b":"KiiBOOM","m":"Phantom 81 V2","lay":"75+knob","keys":82,"size":"75k","mat":"acr","matN":"acrylic","fin":"transparent","col":[["Clear-Purple","#c9b8e8"],["Clear-Pink","#f2c4d6"],["Clear-Blue","#b9d6f0"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio","ang":null,"kg":1.5,"front":null,"stab":{"inc":true,"brand":"propios","type":"plate","lube":null},"foam":[],"price":115.0,"cur":"€","note":"Carcasa de acrílico totalmente transparente con PCB de color y detalles dorados; la estrella de los teclados 'cristal'.","src":["https://epomaker.com/products/kiiboom-phantom-81-v2","https://www.techwalls.com/kiiboom-phantom-81-v2-mechanical-keyboard-review","https://thinkcomputers.org/kiiboom-phantom-81-v2-review/"],"v":1,"px":0,"pb":"montado 159 $ en Epomaker; barebone estimado ~40 $ menos","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},"det":"Carcasa totalmente transparente (se ve la PCB desde abajo); RGB muy brillante; keycaps transparentes brillantes."},
{"b":"KiiBOOM","m":"Loop65","lay":"65+knob","keys":66,"size":"65k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black/Grey","#3a3b3e"],["Purple/Pink","#c9a3d4"]],"mount":"gasket","plates":["FR4"],"hs":"5-pin","leds":"LEDs sur","flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":1.5,"front":null,"stab":{"inc":true,"brand":"propios","type":"plate","lube":null},"foam":["Poron sándwich","IXPE bajo switches","lámina PET","espuma de placa","espuma de PCB","Poron inferior"],"price":95.0,"cur":"€","note":"Carcasa de aluminio modular de seis piezas con laterales bicolor intercambiables y una pila de espumas muy completa.","src":["https://kbd.news/KiiBOOM-LOOP65-review-2653.html"],"v":1,"px":0,"pb":"estimado por serie KiiBOOM (barebone 65% aluminio ~99 $)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":""},"det":"Carcasa de aluminio CNC en 6 piezas (top, bottom y paneles laterales a cada lado), bicolor (negro/gris o morado/rosa); encoder arriba a la derecha; 322x114x45 mm."},
{"b":"Epomaker","m":"TH80 Pro","lay":"75+knob","keys":80,"size":"75k","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#232323"]],"mount":"gasket","plates":["acero"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio","ang":null,"kg":null,"front":23,"stab":{"inc":true,"brand":"propios","type":"plate","lube":true},"foam":["espuma de carcasa","espuma de PCB"],"price":69.0,"cur":"€","note":"Barebone plástico tri-modo muy barato y famoso; sólo ANSI y sin VIA (software propio).","src":["https://epomaker.com/products/epomaker-th80-kit","https://www.parkablogs.com/content/epomaker-th80-v2-pro-keyboard-review"],"v":1,"px":0,"pb":"Epomaker TH80 Pro Kit 65,99 $ (sin IVA) → ~69 € con IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":23,"a":0,"k":"tw"},"det":"Carcasa de plástico; knob redondo de volumen arriba; botón de encendido y compartimento para el dongle en la parte inferior; patas de dos niveles."},
{"b":"Feker","m":"IK75 Pro","lay":"75+knob","keys":null,"size":"75k","mat":"abs","matN":"plastic","fin":null,"col":[["White","#f2f2f0"],["Black","#232323"]],"mount":"gasket","plates":["PC","acero"],"hs":"5-pin","leds":null,"flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":10000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio","ang":null,"kg":0.85,"front":null,"stab":{"inc":true,"brand":"propios","type":null,"lube":true},"foam":["espuma EVA","Poron"],"price":57.0,"cur":"€","note":"Barebone de plástico tri-modo muy barato que se vende de verdad como kit; trae placa PC y de acero, 3 capas de espuma y dos baterías que suman 10000 mAh.","src":["https://www.whatgeek.com/en-gb/products/feker-ik75-pro-3-mode-diy-kit","https://keeb-finder.com/keyboards/compare/feker-ik75-pro-3-mode-diy-kit-vs-keychron-k6-pro-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"barebone ~59 $; estimado AliExpress/Amazon UE","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},"det":"Carcasa de PC (policarbonato) con knob de volumen/play; 82 teclas; 0.85 kg."},
{"b":"CIDOO","m":"V65 V2","lay":"65+knob","keys":66,"size":"65k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Green","#a9c9a4"],["Blue","#a9c6e3"],["Pink","#f2c4d6"],["White","#f2f2f0"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"cable + BT","bat":3000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":1.32,"front":null,"stab":{"inc":true,"brand":"propios","type":"plate","lube":null},"foam":["Poron en placa","Poron en carcasa","PE PCB foam"],"price":75.0,"cur":"€","note":"65% de aluminio CNC con rueda y VIA en colores pastel; es solo cable + Bluetooth (no tiene 2,4 GHz).","src":["https://jlitebn.com/products/cidoo-v65-v2-barebones-blue","https://ctrlshiftstore.com/products/cidoo-v65-pro-barebone-kit","https://landingpad.shop/products/v65-keyboard-diy-kit"],"v":1,"px":0,"pb":"estimado por serie CIDOO (V65 Pro barebone ~120 $, V65 V2 bastante más barato)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},"det":"Marco de aluminio CNC con acabado en pintura en polvo; 35x14x4 cm."},
{"b":"KBDfans","m":"Tofu65 2.0","lay":"65","keys":68,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / e-coat","col":[["Black","#1c1c1e"],["White","#f2f2f0"],["Gray","#8a8d91"],["Silver","#c9cacc"],["Burgundy Red","#6d1f2b"],["Pine Green","#2f4a3a"],["Lavender","#b9a7d6"],["Klein Blue","#002fa7"]],"mount":"top mount / gasket (silicone bowl o silicone socks) — 3 estilos","plates":["PC","aluminio","FR4","fibra de carbono"],"hs":"hotswap (tipo de pin no especificado) o no (solder); PCB hotswap 1,2 mm flex-cut con RGB per-key","leds":null,"flex":true,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":7,"kg":1.7,"front":18.5,"stab":{"inc":true,"brand":"Cherry-style (KBDfans)","type":"screw","lube":null},"foam":["espuma de carcasa","espuma de PCB","EVA bajo switches"],"price":202.0,"cur":"€","note":"El clásico 65% de aluminio, ahora con 3 estilos de montaje (top/gasket bowl/socks) y barra de peso de latón; precio = kit 133 USD + PCB hotswap flex-cut 55 USD. La PCB se compra aparte (KBDfans: +55 $ hot-swap o +50 $ solder).","src":["https://kbdfans.com/products/tofu65-2-0","https://divinikey.com/products/kbdfans-tofu65-2-0-keyboard-kit","https://keebsforall.com/products/kbdfans-tofu65-2-0-keyboard-kit","https://kbdfans.com/products/tofu65-2-0-pcb"],"v":1,"px":0,"pb":"188 $ (Divinikey 175–205 $) sin IVA → +21% IVA importación","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"bar","wf":"brushed","t":0,"ind":"none","e":"auto","f":18.5,"a":7,"k":"afw"},"det":"Aluminio anodizado o con E-coating; barra de peso de latón chorreado con E-coating transparente (no está claro si queda a la vista); patas de silicona que tapan los tornillos; trasera 32.5 mm; 313.7x115.7 mm.","caseOnly":1,"parts":[["Kit (carcasa, placa, stabs y espumas)",143],["PCB hot-swap flex-cut",59]]},
{"b":"KBDfans","m":"KBD67 Lite R4","lay":"65","keys":68,"size":"65","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#1e1e1e"],["White","#f4f4f2"],["Transparent","#dfe6ea"],["Flamingo Pink","#f4a6b8"],["Bonnie Cream","#efe3c8"],["Steel Gray","#6e747a"],["Vivid Violet","#8a5cc7"],["Powder Blue","#a9c6e3"]],"mount":"gasket","plates":["PC"],"hs":"hotswap Kailh (tipo de pin no especificado)","leds":null,"flex":false,"conn":"cable (también versión Bluetooth 4.0, batería no incluida)","bat":"n/a","knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA (wired); TMK con soporte VIA (BT)","ang":6,"kg":null,"front":null,"stab":{"inc":true,"brand":"Cherry","type":"screw","lube":null},"foam":["espuma inferior","silicona","pegatinas de espuma para stabs"],"price":117.0,"cur":"€","note":"El kit económico de referencia: carcasa ABS con placa PC inyectada y sonido 'thocky' por poco dinero; ojo, KBDfans lo marca como descontinuado.","src":["https://kbdfans.com/products/kbd67lite","https://divinikey.com/products/kbdfans-kbd67-lite-mechanical-keyboard-diy-kit","https://cultists.network/?p=7934"],"v":1,"px":0,"pb":"KBDfans 109 $ (Divinikey 118,95 $) sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":6,"k":"aw"},"det":"Carcasa de ABS (superior e inferior) en muchos colores, incluido transparente."},
{"b":"KBDfans","m":"KBD75 V3.1","lay":"75","keys":84,"size":"75","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Grey","#7d8085"],["Light Blue","#a9c8e6"],["Pine Green","#2f4a3a"],["Burgundy","#6d1f2b"],["Deep Blue","#1f2f5a"],["Purple","#6c4f93"]],"mount":"top mount","plates":["aluminio","PC (aparte)","latón (aparte)"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":null,"flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"side light","fw":"","ang":7,"kg":null,"front":null,"stab":{"inc":true,"brand":"Cherry-style","type":"screw","lube":null},"foam":["espuma de PCB","espuma de carcasa"],"price":212.0,"cur":"€","note":"75% de aluminio con capa intermedia de acrílico iluminada en RGB, un clásico de KBDfans.","src":["https://mechanicalkeyboards.com/products/kbdfans-kbd75-v31-grey-barebones-75-diy-keyboard-kit","https://keeb-finder.com/keyboards/kbdfans-kbd75-v31-kbd75-v31-barebones-75-diy-kit-pine-green-barebones-75-diy-kit","https://keebsforall.com/products/kbdfans-kbd75-mechanical-keyboard-kit"],"v":1,"px":0,"pb":"KBDfans 197 $ sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":7,"k":"a"},"det":"Carcasa de aluminio top-mount con capa intermedia de acrílico iluminada con RGB (franja de luz lateral)."},
{"b":"KBDfans","m":"Tiger Lite","lay":"TKL","keys":87,"size":"tkl","mat":"abs","matN":"plastic","fin":"plástico ABS inyectado (sin acabado especial)","col":[["Black","#1e1e1e"],["White","#f4f4f2"],["Pink","#f2b6c6"],["Steel Gray","#6e747a"],["Transparent White","#e6eaec"],["Transparent Ink","#3a3f4a"],["Transparent Green","#9fd8b5"],["Transparent Purple","#b7a3dc"]],"mount":"leaf spring + gasket (silicone socks)","plates":["PC"],"hs":"hotswap (tipo de pin no especificado)","leds":"solo underglow","flex":true,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"underglow","fw":"QMK","ang":7,"kg":null,"front":17.5,"stab":{"inc":true,"brand":"Cherry-style (con shims)","type":"screw","lube":null},"foam":["espuma de carcasa","espuma de PCB","pads bajo switches","tape mod"],"price":139.0,"cur":"€","note":"TKL de ABS barato con montaje leaf spring y PCB flex-cut 1.2 mm; trae hasta tape mod y funda.","src":["https://kbdfans.com/collections/all/products/kbdfans-tiger-lite-keyboard-kit","https://divinikey.com/products/kbdfans-tiger-lite-tkl-keyboard-kit","https://drop.com/buy/kbdfans-tiger-lite-80-mechanical-keyboard-kit","https://kineticlabs.com/keyboards/kbdfans/kbdfans-tiger-lite-mechanical-keyboard"],"v":1,"px":0,"pb":"KBDfans 129 $ sin IVA → +21% IVA (en lista de espera)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":17.5,"a":7,"k":"fw"},"det":"TKL con carcasa de ABS inyectado en varios colores; 358x134x31.9 mm."},
{"b":"Keychron","m":"Q1 Max (Barebone)","lay":"75+knob","keys":null,"size":"75k","mat":"alu","matN":"aluminium","fin":"sandblasted + polished (CNC 6063)","col":[["Carbon Black","#2b2b2d"],["Shell White","#e9e7e2"],["Purple","#6c5a8e"]],"mount":"gasket (double-gasket)","plates":["PC"],"hs":"3-pin y 5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":5.2,"kg":1.724,"front":20.7,"stab":{"inc":true,"brand":"Keychron","type":"screw","lube":null},"foam":["espuma absorbente","IXPE bajo switches","lámina PET","látex","almohadilla inferior","espuma de carcasa"],"price":204.0,"cur":"€","note":"75% de aluminio CNC tri-mode con doble gasket y 4000 mAh; peso 1724 g es del montado completo.","src":["https://www.keychron.com/collections/custom-keyboards/products/keychron-q1-max-qmk-via-wireless-custom-mechanical-keyboard","https://www.keychron.com.es/products/keychron-q1-max-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"keychron.com desde 189,99 $ (barebone) sin IVA → ~204 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":20.7,"a":5.2,"k":"abft"},"det":"Aluminio CNC 6063 pulido y chorreado; knob en la esquina superior derecha; dos switches traseros (2.4G/BT/cable y Win/Mac); sin patas ajustables; trasera 31.8 mm; 327.5x145 mm."},
{"b":"Keychron","m":"Q2 Pro (Barebone)","lay":"65+knob","keys":null,"size":"65k","mat":"alu","matN":"aluminium","fin":"anodized + sandblasted","col":[["Carbon Black","#2b2b2d"],["Silver Grey","#b8babd"],["Shell White","#e9e7e2"]],"mount":"gasket (double-gasket)","plates":["PC"],"hs":"3-pin y 5-pin","leds":"LEDs sur","flex":null,"conn":"cable + Bluetooth 5.1 (sin 2.4G)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":6.5,"kg":1.489,"front":21,"stab":{"inc":true,"brand":"Keychron","type":"screw","lube":null},"foam":["espuma absorbente","espuma de carcasa"],"price":193.0,"cur":"€","note":"65% de aluminio con knob y Bluetooth (no tiene 2.4G); peso 1489 g del montado completo.","src":["https://keychron.com/products/keychron-q2-pro-qmk-via-wireless-custom-mechanical-keyboard","https://divinikey.com/products/keychron-q2-pro-wireless-65-keyboard","https://www.pbtech.com/pacific/product/KEYKCH1341/Keychron-Q2P-B1-65-Barebone-RGB-Carbon-Black-QMKVI"],"v":1,"px":0,"pb":"179 $ → ~193 € IVA ES; MaxGaming (IVA 25%) lo vende a 219 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":21,"a":6.5,"k":"abf"},"det":"Aluminio CNC pulido, anodizado y chorreado; knob de aluminio; sin branding llamativo; trasera 34.8 mm; patas de 2.7 mm; solo BT + cable."},
{"b":"Keychron","m":"V1 Max (Barebone)","lay":"75+knob","keys":null,"size":"75k","mat":"abs","matN":"plastic","fin":"n/a","col":[["Carbon Black","#2b2b2d"]],"mount":"gasket","plates":["PC"],"hs":"3-pin y 5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":3.5,"kg":0.77,"front":21.5,"stab":{"inc":true,"brand":"Keychron","type":"screw","lube":null},"foam":["espuma absorbente"],"price":102.0,"cur":"€","note":"El tri-mode más barato de Keychron: ABS, gasket, QMK y 4000 mAh; patas con 3 ángulos (3.5/7.1/9.5°). Barebone desde 94,99 USD (a veces rebajado a 75,99); 770 g es el peso montado.","src":["https://pccasegear.com/products/64796/keychron-v1-max-wireless-mech-keyboard-carbon-black-red-switch","https://www.pbtech.com/pacific/product/KEYKCH1349/Keychron-V1M-Z4-75-Barebone-RGB-Carbon-Black-QMKVI","https://keychron.fr/fr/products/keychron-v1-max-qmk-via-clavier-mecanique-personnalise-sans-fil","https://www.keychron.com/products/keychron-v1-max-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"94,99 $ sin IVA → ~102 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":21.5,"a":3.5,"k":"afw"},"det":"Carcasa de ABS; knob; patas ajustables (3.5°, 7.1° o 9.5°); trasera 29.4 mm."},
{"b":"Keychron","m":"Q3 Pro (Barebone)","lay":"TKL+knob","keys":null,"size":"tklk","mat":"alu","matN":"aluminium","fin":"anodized + sandblasted","col":[["Carbon Black","#2b2b2d"],["Silver Grey","#b8babd"],["Shell White","#e9e7e2"],["Olive Green","#5f6b4a"]],"mount":"gasket (double-gasket)","plates":["PC"],"hs":"3-pin y 5-pin","leds":"LEDs sur","flex":null,"conn":"cable + Bluetooth 5.1 (sin 2.4G)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":5.2,"kg":1.762,"front":19.7,"stab":{"inc":true,"brand":"Keychron","type":"screw","lube":null},"foam":[],"price":198.0,"cur":"€","note":"TKL de aluminio con knob y Bluetooth; existe versión con y sin knob.","src":["https://www.keychron.com/products/keychron-q3-pro-qmk-via-wireless-custom-mechanical-keyboard","https://pccasegear.com/products/63591/keychron-q3-pro-wireless-rgb-barebone-keyboard-barebone-black"],"v":1,"px":0,"pb":"estimado por serie Q Pro (~184 $ barebone) → IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":19.7,"a":5.2,"k":"af"},"det":"TKL de aluminio CNC 6063 anodizado y chorreado; la versión SE tiene knob algo descentrado; trasera 32.6 mm."},
{"b":"Glorious","m":"GMMK Pro (Barebone 75%)","lay":"75+knob","keys":82,"size":"75k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black Slate","#2a2c30"],["White Ice","#e8e9eb"]],"mount":"gasket","plates":["aluminio","PC","latón"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"cable","bat":"n/a","knob":true,"screen":false,"rgb":"per-key","fw":"Glorious CORE + compatible QMK/VIA","ang":6,"kg":1.5,"front":null,"stab":{"inc":true,"brand":"Glorious GOAT","type":"screw","lube":true},"foam":["espuma de carcasa"],"price":129.0,"cur":"€","note":"El 75% que popularizó los kits gasket de aluminio con knob y RGB lateral; placa de aluminio de serie.","src":["https://gloriousgaming.com/en-de/products/glorious-gmmk-pro-75-barebone-black","https://www.pccasegear.com/products/52451/glorious-gmmk-pro-75-barebone-keyboard-black-slate","https://switchandclick.com/gmmk-pro/"],"v":1,"px":0,"pb":"modelo antiguo, PVP UE 169,99 € pero hoy rebajado; el sucesor GMMK 3 Pro está a 58 €","look":{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":6,"k":"au"},"det":"Aluminio CNC (negro o White Ice); knob metálico intercambiable (plata/dorado); difusores de luz laterales; 75% con bloques separados; sin patas; 332x135x32 mm; logo grande mecanizado en la base."},
{"b":"Glorious","m":"GMMK 3 Pro (Barebones 75%)","lay":"75+knob","keys":null,"size":"75k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#232427"],["Silver","#c4c6c9"]],"mount":"gasket (sistema modular)","plates":[],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"cable + inalámbrico (Glorious no detalla si 2.4G y/o Bluetooth)","bat":null,"knob":true,"screen":false,"rgb":"per-key","fw":"Glorious CORE","ang":null,"kg":null,"front":null,"stab":{"inc":null,"brand":null,"type":null,"lube":null},"foam":["espuma absorbente"],"price":57.9,"cur":"€","note":"Sucesor modular del GMMK Pro (65/75/100%) con inalámbrico y placa personalizable desde la web de Glorious.","src":["https://gloriousgaming.com/products/gmmk-3-pro-barebones-keyboard","https://www.gloriousgaming.com/en-uk/products/gmmk-3-pro-barebones-keyboard","https://gstylemag.com/2025/12/16/glorious-gmmk-3-pro-review/","https://gloriousgaming.com/en-fr/products/gmmk-3-pro-barebones-keyboard","https://gloriousgaming.com/products/gmmk-3-pro-prebuilt-wireless-keyboard"],"v":1,"px":1,"pb":"Caseking 57,90 € IVA incl. (antes 68,90 €, liquidación)","look":{"b":"tr","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":2,"ind":"none","e":"round","f":19,"a":0,"k":"beftu"},"det":"Aluminio CNC anodizado de formas curvas; knob y badge intercambiable arriba a la derecha; difusores RGB en los laterales; parte baja de la carcasa sobresale hacia atrás; logo grande mecanizado en la base."},
{"b":"Wuque Studio","m":"Zoom65 V3","lay":"65","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":"electrostatic spray / e-coat (Klein Blue, Scarlet Red, E-White) / anodized (SE)","col":[["E-White","#eeeeea"],["Klein Blue","#002fa7"],["Scarlet Red","#b3202a"]],"mount":"multi-mount (7 sistemas incluidos)","plates":["PC","fibra de carbono","POM"],"hs":"hotswap (tipo de pin no especificado)","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":null,"knob":false,"screen":true,"rgb":"per-key","fw":"QMK/VIA","ang":6.5,"kg":null,"front":null,"stab":{"inc":true,"brand":null,"type":"screw","lube":null},"foam":["kit de Poron"],"price":191.0,"cur":"€","note":"65% de aluminio con pantalla LCD, tri-mode, PCB hotswap RGB, 7 sistemas de montaje y PCB a elegir (1.2 mm flex-cut o 1.6 mm sin flex-cut); 2 baterías y stabs 5+1 incluidos.","src":["https://cannonkeys.com/products/pre-order-zoom65-v3-keyboard","https://keebsforall.com/products/zoom65-v3-by-meletrix","https://keeb-finder.com/keyboards/compare/zoom64-60-iso-ansi-mechanical-keyboard-kit-vs-zoom65-v3","https://cannonkeys.com/products/zoom65-v3-keyboard"],"v":1,"px":0,"pb":"Computer Orbit EU: base kit 164,95–176,95 € (sin plate) + plate ~26 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"pvd","t":1,"ind":"none","e":"auto","f":0,"a":6.5,"k":"aw"},"det":"Aluminio; peso trasero externo (PVD negro en carcasas negras, E-White en blancas, anodizado dorado en el resto); módulo LCD por defecto; luz trasera opcional (tail light esmerilada o roja); altura de 'frente/frente superior' 22.33 mm; 324.4x117.9x34 mm."},
{"b":"Wuque Studio","m":"Zoom75 TIGA","lay":"75+screen","keys":null,"size":"75s","mat":"alu","matN":"aluminium","fin":"electrostatic spray (Acustatic) / anodized","col":[["Black","#1f1f21"],["White","#f2f2ef"],["E-White","#eeeeea"],["Milk Tea","#d9c3a5"],["Forest Green","#2f4f3a"],["Grape Purple","#5b3a73"],["Gunmetal Gray","#4a4d52"],["Sky Blue","#8fc1e6"]],"mount":"top mount / O-ring partido / barra de silicona / partículas de gel de sílice","plates":[],"hs":"hotswap (tipo de pin no especificado)","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":true,"screen":true,"rgb":"none","fw":"QMK/VIA","ang":6.5,"kg":null,"front":17.57,"stab":{"inc":null,"brand":null,"type":null,"lube":null},"foam":["Poron (soft)","cork sandwich (crisp)","classic foam (standard)"],"price":231.0,"cur":"€","note":"75% con rueda de scroll, pantalla 60 FPS intercambiable por badge, batería de 8000 mAh y 4 montajes; PCB 1.2 mm flex-cut o 1.6 mm sin flex-cut; 200-215 USD según color.","src":["https://cannonkeys.com/products/zoom75-tiga-keyboard","https://keebsforall.com/products/pre-order-zoom75-tiga"],"v":1,"px":0,"pb":"215 $ → +IVA; Zoom75 EE en Computer Orbit EU 244,95 €","look":{"b":"back","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":17.57,"a":6.5,"k":"abf","scr":"fr"},"det":"Aluminio CNC; módulo con pantalla grande + knob tipo rueda (intercambiable por badge o teclas); zona de badge sobre el puerto USB; diseño trasero 'Dual-Wing' con aletas personalizables; peso externo opcional; ancho 323.77 mm."},
{"b":"Qwertykeys","m":"QK65 v2","lay":"65","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / spray / PVD (peso)","col":[["Black","#1f1f21"],["Silver","#c4c6c9"],["Navy","#24314f"],["Champagne","#d8c3a0"],["Ice Blue","#a8cde3"],["Lilac","#c3b1db"],["Pink","#f2b9c8"],["Retro White","#ece6d6"]],"mount":"gasket (silicone gaskets)","plates":[],"hs":"hotswap (tipo de pin no especificado) / opción HE","leds":null,"flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4400,"knob":false,"screen":true,"rgb":"side light","fw":"software propio (el PCB tri-mode NO es QMK/VIA)","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":"Qwertykeys NeoStab","type":"clip","lube":null},"foam":["espuma de carcasa","lámina PE","espuma de PCB"],"price":188.0,"cur":"€","note":"65% de aluminio con pantalla y tira LED frontal; 2 baterías de 2200 mAh. Su PCB tri-mode no es QMK.","src":["https://www.qwertykeys.com/products/qk65-v2","https://www.qwertykeys.com/products/qk65v2-classic","https://milktooth.com/catalog/item/qwertykeys-qk65v2-0393-first-light-anodised-case"],"v":1,"px":0,"pb":"QK65 V2 Classic 175 $ (Dangkeebs) sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":""},"det":"Carcasa de 3 piezas (top, bottom y peso); acabados anodizados o en spray con purpurina; incluye set de badges; patas de goma grises y blancas."},
{"b":"Qwertykeys","m":"QK75N","lay":"75+screen","keys":null,"size":"75s","mat":"alu","matN":"aluminium","fin":"anodized / e-coat (electroforesis) / PVD","col":[["Circuit - Anodized Silver","#c4c6c9"],["Circuit - Anodized Black","#1f1f21"],["Retro (Cream/Red)","#ece2c8"],["Meow (Blue/Pink)","#8fb6e0"],["Smile (Green/Yellow)","#8cc49a"],["Mystery (Navy/Purple)","#26305a"]],"mount":null,"plates":[],"hs":"hotswap (no verificado)","leds":null,"flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4400,"knob":true,"screen":true,"rgb":"none","fw":"software propio (QK software; tri-mode NO es QMK/VIA)","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":[],"price":210.0,"cur":"€","note":"75% con pantalla, knob rotatorio y badge en todas las versiones, 2 baterías de 2200 mAh; muchos colorways temáticos bicolor.","src":["https://www.qwertykeys.com/products/qk75n","https://milktooth.com/catalog/item/qwertykeys-qk-qk75n-0699-circuit-anodized-silver"],"v":1,"px":0,"pb":"195 $ sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"","scr":"fr"},"det":"75% de aluminio anodizado (p. ej. Circuit - Anodized Silver); no se encontró descripción del exterior."},
{"b":"Qwertykeys","m":"Neo65 Core Plus","lay":"65","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / spray","col":[["Black","#1f1f21"],["Silver","#c4c6c9"],["Burgundy","#6d1f2b"],["Heather Purple","#8a77a6"],["Titanium Grey","#6f7377"],["Teal","#2f7a7a"],["Jade","#5f9f84"],["Slate Blue","#4f6688"]],"mount":"O-ring / PCB gasket (doble sistema)","plates":["fibra de carbono","aluminio","PP"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"sin LEDs","flex":false,"conn":"cable o tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4400,"knob":false,"screen":false,"rgb":"none","fw":"VIA","ang":7,"kg":1.34,"front":18.1,"stab":{"inc":true,"brand":"Qwertykeys NeoStab","type":"clip","lube":null},"foam":["lámina PE","espuma de PCB","Poron en carcasa"],"price":113.0,"cur":"€","note":"El 65% de aluminio unibody más barato de los buenos: 75 USD con PCB y placa, montaje O-ring o gasket; batería 2x2200 mAh solo en tri-mode.","src":["https://divinikey.com/products/qwertykeys-neo65-core-plus-keyboard","https://unikeyboards.com/products/neo65-core-plus-keyboard-kit","https://divinikey.com/products/qwertykeys-neo65-cu-keyboard"],"v":1,"px":0,"pb":"qwertykeys.com ahora 105 $ (antes 75 $) sin IVA → +21% IVA","look":{"b":"none","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":18.1,"a":7,"k":"af"},"det":"Carcasa unibody de aluminio anodizado (o Spark White con purpurina); logo 'Orbit' grabado; peso 3D de cobre o latón integrado; 312.7x110.7 mm."},
{"b":"Qwertykeys","m":"Neo80","lay":"TKL","keys":87,"size":"tkl","mat":"alu","matN":"aluminium","fin":"anodized / spray","col":[["Black","#1f1f21"],["Silver","#c4c6c9"],["Navy","#24314f"],["Champagne","#d8c3a0"],["Green","#3f6b4f"],["Purple","#6a4f8f"],["Red","#a82a2f"],["Baby Blue","#a9cbe8"]],"mount":"gasket / O-ring / sandwich","plates":["fibra de carbono","aluminio","FR4","POM","PC"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"sin LEDs","flex":false,"conn":"cable o tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4400,"knob":false,"screen":false,"rgb":"none","fw":"","ang":6.5,"kg":2.22,"front":18,"stab":{"inc":true,"brand":"Qwertykeys NeoStab","type":"clip","lube":null},"foam":["lámina PE","espuma de PCB","Poron en carcasa"],"price":128.0,"cur":"€","note":"TKL WK de aluminio muy configurable (3 montajes, 5 placas o plateless); la carcasa sola cuesta 38 USD y PCB, placa y peso se compran aparte.","src":["https://divinikey.com/products/qwertykeys-neo80-case","https://divinikey.com/products/qwertykeys-neo80-cu-keyboard","https://www.keebsforall.com/products/neo80-by-qwertkeys"],"v":1,"px":0,"pb":"estimado por serie Neo (Neo80 aluminio ~119 $) → +IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"bar","wf":"mirror","t":1,"ind":"none","e":"auto","f":18,"a":6.5,"k":"afw"},"det":"TKL de aluminio anodizado o en spray; barra de peso en spray (blanco/negro/dorado), PVD espejo (plata, Dusk, Chroma), stone-washed o cobre; biseles finos; bottom puede ser de otro color; 359.5x141.7 mm."},
{"b":"Mode Designs","m":"Sonnet","lay":"75","keys":null,"size":"75","mat":"alu","matN":"mixed","fin":"media-blasted; e-coat (top) + anodizado (bottom) en la edición base","col":[["Studio Light","#e7e4dc"],["Golden Beige","#cdb68f"],["Black Sesame","#2a2a2a"],["Forest Mocha","#4a4a38"],["Steel Mushroom","#9a948a"]],"mount":"block mount (Lattice / Black Lattice / Top Mount blocks)","plates":["POM","aluminio","fibra de carbono","cobre"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"sin LEDs","flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"QMK/VIA","ang":5.5,"kg":1.8,"front":19,"stab":{"inc":false,"brand":"Mode Stabilizers (add-on de 15 USD, no incluidos)","type":null,"lube":null},"foam":["Poron de placa (opcional, aparte)","Poron de carcasa (opcional, aparte)","lámina PE (opcional, aparte)"],"price":311.0,"cur":"€","note":"75% premium de aluminio con pieza de acento y montaje por bloques Lattice; pesa 1,8-3,4 kg (4-7,5 lb) montado según configuración (kg = mínimo montado). El kit de espumas y los stabs se compran aparte.","src":["https://modedesigns.com/pages/sonnet","https://compendium.modedesigns.com/keyboards/sonnet-2026/","https://modedesigns.com/products/sonnet","https://modedesigns.com/products/sonnet-foam-kit"],"v":1,"px":0,"pb":"289 $ sin IVA → +21% IVA importación","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"bar","wf":"brushed","t":0,"ind":"none","e":"auto","f":19,"a":5.5,"k":"w"},"det":"Top y bottom configurables (bottom en aluminio, PC, espejo, latón, cobre...); pieza de acento (latón/cobre cepillado, espejo, etc.) además de un peso interno; stacked-mount."},
{"b":"Mode Designs","m":"Envoy","lay":"65","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":null,"col":[["Black","#1f1f21"],["White","#f2f2ef"],["Green","#3f5e4a"],["Mirage","#8b8f97"],["Polycarbonate (clear)","#dfe6ea"]],"mount":"block mount (Lattice / Solid blocks)","plates":["FR4","POM","aluminio","fibra de carbono","cobre"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"solo underglow","flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"underglow","fw":"QMK/VIA","ang":5.8,"kg":null,"front":19.5,"stab":{"inc":false,"brand":"Durock V2 (solo en Full Kits)","type":"screw","lube":null},"foam":["Poron de placa (opcional)","Poron de carcasa (opcional)","lámina PE (opcional)"],"price":203.0,"cur":"€","note":"65% de Mode con chasis de aluminio o policarbonato y montaje por bloques; 0,6-1,5 kg sin montar según peso/acento.","src":["https://green-keys.info/en/keyboard/mode-design-envoy","https://green-keys.info/en/mode-designs-keyboard-envoy-review-a-mechanical-keyboard-with-a-unique-keystroke-feel/","https://modedesigns.com/products/anthracite-envoy-prebuilt","https://modedesigns.com/products/envoy","https://modedesigns.com/products/envoy-foam-kit"],"v":1,"px":0,"pb":"189 $ sin IVA → +21% IVA (Envoy en stock final)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"bar","wf":"mirror","t":0,"ind":"none","e":"round","f":19.5,"a":5.8,"k":"abefw"},"det":"Carcasa de una pieza con bordes suaves; acento a lo largo del borde trasero (gris, oro, nogal, cobre, multicolor, espejo plata); peso de cobre en la base; base discreta con patas empotradas; underglow RGB; 317x112 mm."},
{"b":"CannonKeys","m":"Bakeneko65 CNC","lay":"65","keys":67,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#1f1f21"],["Silver","#c4c6c9"],["Navy","#24314f"],["Lilac","#c3b1db"],["Rose Gold","#d9a99a"]],"mount":"o-ring","plates":["FR4"],"hs":"hotswap (tipo de pin no especificado) o no (solder, add-on)","leds":"LEDs sur","flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"QMK/VIA","ang":6,"kg":0.942,"front":null,"stab":{"inc":true,"brand":"Cherry","type":"clip","lube":null},"foam":[],"price":210.0,"cur":"€","note":"65% open-source con montaje O-ring (sin tornillos de montaje) y peso de zinc; LEDs blancos por tecla, no RGB; no admite stabs screw-in en espacio/backspace.","src":["https://cannonkeys.com/products/bakeneko65-cnc","https://www.tomshardware.com/reviews/cannonkeys-bakeneko65","https://nextrift.com/?p=18387"],"v":1,"px":0,"pb":"195 $ sin IVA → +21% IVA importación","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":6,"k":"ae"},"det":"Aluminio CNC anodizado (navy, lila, negro, plata, oro rosa) con peso de zinc; base sin agujeros; chaflanes en esquinas."},
{"b":"KBDfans","m":"Tofu60 2.0","lay":"60 (WK / WKL / HHKB)","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodized / e-coat","col":[["Black","#1c1c1e"],["Snow","#f2f2ef"],["Anodized Gray","#7d7f82"],["Azure (E-coat)","#3a7bd5"],["Lavender (E-coat)","#b9a6d9"],["Red (E-coat)","#b3202a"],["Silver","#c7c9cc"]],"mount":"top mount / silicone socks / silicone bowl (3 opciones)","plates":["PC","aluminio","FR4","fibra de carbono"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"sin LEDs","flex":true,"conn":"cable (USB-C por daughterboard)","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"QMK/VIA (mismo firmware que OG60)","ang":7,"kg":1.4,"front":18.5,"stab":{"inc":true,"brand":"Cherry","type":"screw","lube":null},"foam":["Poron de placa","Poron inferior","pad EVA bajo switches"],"price":191.0,"cur":"€","note":"Rediseño 2.0 del clásico 60% de KBDfans: aluminio con peso de latón, montaje top/socks/bowl y PCB 1.2 mm flex-cut sin RGB; 109 USD carcasa + 50 PCB hotswap + 19 placa. 1,4 kg sin montar. Descatalogado en KBDfans (quedan existencias en tiendas).","src":["https://kbdfans.com/products/tofu60-2-0-diy-kit","https://kbdfans.com/products/tofu60-2-0","https://divinikey.com/collections/frontpage/products/kbdfans-tofu60-2-0-keyboard-kit","https://green-keys.info/en/keyboard/kbdfan-tofu-60-2-0/"],"v":1,"px":0,"pb":"KBDfans 178 $ sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":18.5,"a":7,"k":"af"},"det":"Aluminio anodizado o con recubrimiento electrostático; incluye peso de latón; daughterboard USB-C; trasera 32.5 mm; 294.7x115.7 mm.","caseOnly":1,"parts":[["Carcasa (con stabs y peso)",117],["PCB hot-swap flex-cut",54],["Placa",20]]},
{"b":"KBDfans","m":"Tofu60 Redux V2 (solo carcasa)","lay":"60 (GH60)","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodized / e-coat / raw (y versión de acrílico)","col":[["E-coat White","#f1f1ee"],["Pink","#f2b9c8"],["Grey","#8a8d91"],["Black","#1c1c1e"],["Purple","#8a77a6"],["Raw","#b9bbbe"],["Acrílico","#dfe6ea"]],"mount":"tray / OG / O-ring (anillo de silicona CSR)","plates":["PC","aluminio","FR4"],"hs":"según la PCB GH60 que elijas (DZ60RGB V2: hot-swap 5 pines)","leds":"según la PCB","flex":null,"conn":"cable (según la PCB)","bat":"n/a","knob":false,"screen":false,"rgb":"según la PCB","fw":"según la PCB (DZ60RGB V2: QMK/VIA)","ang":7,"kg":0.74,"front":19.7,"stab":{"inc":false,"brand":null,"type":"screw","lube":null},"foam":["Poron de carcasa 1,5 mm","PET 0,05 mm","relleno de silicona"],"price":148.0,"cur":"€","note":"La carcasa 60% más versátil de KBDfans: compatible con PCB GH60 normales y con módulos magnéticos (Wooting 60HE V1/V2, Rakka…). USB ajustable y 3 montajes. Se vende SOLO la carcasa: la PCB, la placa y los stabs van aparte.","src":["https://kbdfans.com/collections/new-arrival/products/tofu60-redux-v2-keyboard-case","https://divinikey.com/products/kbdfans-tofu60-redux-v2-keyboard-case","https://divinikey.com/products/kbdfans-dz60-rgb-v2-hot-swap-pcb"],"v":1,"px":0,"pb":"carcasa 65 $ + PCB DZ60RGB V2 59,95 $ (+21 % IVA) + placa ~15 €","caseOnly":1,"parts":[["Carcasa",70],["PCB DZ60RGB V2 hot-swap",63],["Placa GH60 (PC/alu)",15]],"look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":19.7,"a":7,"k":"af"},"det":"294,8 × 112,25 × 32,82 mm; peso de latón opcional (+25 $, 243 g); bisel fino típico de Tofu."},
{"b":"KBDfans","m":"Tofu60 3.0","lay":"60 (WK / WKL / HHKB)","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodized / e-coat / raw (trasera de aluminio, cobre o acero)","col":[["E-Coating U9","#e9e3d3"],["Anodized Lavender","#b9a6d9"],["Black","#1c1c1e"],["Grey","#8a8d91"],["Pink","#f2b9c8"]],"mount":"top mount / PCB gasket (sin placa opcional)","plates":["PC","FR4","aluminio","PEI","fibra de carbono"],"hs":"PCB a elegir: solder, hot-swap con cable, hot-swap dual-mode o HE","leds":null,"flex":null,"conn":"cable o dual-mode (según la PCB)","bat":1000,"knob":false,"screen":false,"rgb":"según la PCB","fw":"Tofix (web)","ang":7,"kg":null,"front":null,"stab":{"inc":false,"brand":null,"type":"screw","lube":null},"foam":["pads de silicona 'force break'","kit de espumas opcional"],"price":250.0,"cur":"€","note":"La Tofu de nueva generación (2026): acento trasero a la vista, pads de silicona entre carcasas y opción sin placa. La PCB y la placa se eligen y pagan aparte: hot-swap con cable +35 €, dual-mode +44 €, solder +29 €; placa +15–23 €.","src":["https://monacokeys.de/en/products/kbdfans-tofu60-3-0-60-mechanical-aluminium-keyboard-kit","https://divinikey.com/products/kbdfans-tofu60-3-0-keyboard","https://kbdfans.com/blogs/news/tofu60-3-0-vs-tofu65-3-0"],"v":1,"px":1,"pb":"MonacoKeys: kit 200 € + PCB hot-swap 35 € + placa 15 €","caseOnly":1,"parts":[["Kit de carcasa (con peso)",200],["PCB hot-swap con cable",35],["Placa PC/FR4/alu",15]],"look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":7,"k":"afw"},"det":"Trasera con acento expuesto; incluye funda de transporte; compatible con el módulo Wooting 60HE usando la placa HE y el cable FPC de KBDfans."},
{"b":"Wuque Studio","m":"Zoom98","lay":"98","keys":98,"size":"98s","mat":"alu","matN":"aluminium","fin":"electrostatic spray (EE) / e-coat o anodizado (SE)","col":[["Black","#1b1b1d"],["White","#eeeeea"],["Milk Tea","#d9c3a5"],["Sky Blue","#8fc1e6"],["Milky Green","#bcd9b8"],["Plum","#6b3a5a"],["Red","#b3202a"],["Cool Gray","#8a8c8f"]],"mount":"gasket (sleeve)","plates":["PC"],"hs":"hotswap multi-layout (tipo de pin no especificado)","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz) o versión solo cable","bat":4500,"knob":true,"screen":true,"rgb":"per-key","fw":"VIA (tri-mode) / QMK+VIA (cable)","ang":7.7,"kg":2.9,"front":22,"stab":{"inc":true,"brand":"WS 3.1","type":"screw","lube":null},"foam":["kit de Poron"],"price":276.95,"cur":"€","note":"98% de aluminio gasket con módulo intercambiable (LCD de serie, knob, 2 teclas o badge), tri-mode con 2 baterías de 2250 mAh y RGB por tecla; PCB 1.2 mm con o sin flex-cut. 2,9 kg (EE/SE con peso de aluminio, sin switches ni keycaps).","src":["https://wuquestudio.com/products/zoom98","https://cannonkeys.com/products/zoom98-keyboard","https://www.maxgaming.com/en/barebone/zoom98-essential-edition-barebone-hotswap-white"],"v":1,"px":1,"pb":"Computer Orbit EU Zoom98 EE 276,95 € (agotado); SE 300,95–325,95 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"pvd","t":1,"ind":"none","e":"auto","f":22,"a":7.7,"k":"afw","scr":"fr"},"det":"Zona modular con opciones LCD, knob, badge magnético o 2 teclas; peso externo de aluminio anodizado o acero PVD (negro, dorado, prisma...); 2.9-3.4 kg."},
{"b":"Keychron","m":"Q5 Max (Barebone, knob)","lay":"96","keys":100,"size":"98k","mat":"alu","matN":"aluminium","fin":"anodized (CNC 6063, polished + sandblasted)","col":[["Carbon Black","#2b2c2e"],["Shell White","#e9e7e1"]],"mount":"gasket (double gasket)","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":5.2,"kg":2.215,"front":22.6,"stab":{"inc":true,"brand":"Keychron (propios)","type":"screw","lube":true},"foam":["espuma absorbente","IXPE bajo switches","lámina PET","látex","espuma acústica inferior","almohadilla inferior"],"price":189.0,"cur":"€","note":"96% de aluminio con doble gasket, knob y tri-modo con 4000 mAh y 1000 Hz en 2.4G; el peso de 2,215 kg es el de la versión montada.","src":["https://www.keychron.com/products/keychron-q5-max-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"175,99 $ sin IVA → ~189 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":22.6,"a":5.2,"k":"af"},"det":"Aluminio CNC 6063 pulido y chorreado (Carbon Black / Shell White); knob; trasera 35.8 mm."},
{"b":"Keychron","m":"Q6 Max (Barebone, knob)","lay":"100","keys":108,"size":"100","mat":"alu","matN":"aluminium","fin":"anodized (CNC 6063, polished + sandblasted)","col":[["Carbon Black","#2b2c2e"],["Shell White","#e9e7e1"]],"mount":"gasket (double gasket)","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":5.2,"kg":2.184,"front":20.1,"stab":{"inc":true,"brand":"Keychron (propios)","type":"screw","lube":true},"foam":["espuma absorbente","IXPE bajo switches","lámina PET","látex","espuma acústica inferior","almohadilla inferior"],"price":189.0,"cur":"€","note":"Full size 100% de aluminio con gasket, knob y tri-modo; uno de los pocos 100% premium inalámbricos con QMK/VIA. El peso de 2,184 kg es el de la versión montada.","src":["https://www.keychron.com/products/keychron-q6-max-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"175,99 $ sin IVA → ~189 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":20.1,"a":5.2,"k":"af"},"det":"100% de aluminio CNC pulido y chorreado; knob; trasera 32.6 mm."},
{"b":"KPrepublic","m":"BM40 RGB Hotswap (PCB ortolineal)","lay":"40","keys":47,"size":"40","mat":"abs","matN":"sin carcasa (solo PCB; carcasa Planck aparte)","fin":"n/a","col":[["PCB negro","#1d1e21"]],"mount":"tray mount (en carcasas tipo Planck)","plates":["latón","fibra de carbono"],"hs":"hotswap (tipo de pin no especificado)","leds":null,"flex":false,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":"BM40 2U (KPrepublic)","type":null,"lube":null},"foam":[],"price":48.0,"cur":"€","note":"OJO: KPrepublic vende el BM40 como PCB (44,90 USD; 46,90 con stab 2U), sin carcasa: RGB por tecla + 6 LEDs underglow, placa de latón o fibra de carbono aparte. Ortolineal 4x12 (47 teclas MIT); aquí se dibuja como un 40% normal.","src":["https://kprepublic.com/products/bm40-rgb-bm40-hot-swappable-custom-mechanical-keyboard-pcb-rgb-switch-leds-type-c-programmed-40-planck","https://kprepublic.com/collections/bm40/products/bm40-rgb-40-hot-swap-custom-mechanical-keyboard-pcb-qmk-underglow-type-c-planck","https://kprepublic.com/collections/bm40","https://cgit.krebsco.de/qmk_firmware/plain/keyboards/kprepublic/bm40hsrgb/readme.md"],"v":0,"px":0,"pb":"46,9 $ (KPrepublic/AliExpress, IVA incl. en UE)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"b"},"det":"Es solo PCB ortolineal 40% (12x4) RGB hotswap; el aspecto depende de la carcasa que se elija."},
{"b":"Leobog","m":"Hi8","lay":"75+knob","keys":80,"size":"75k","mat":"alu","matN":"aluminium","fin":"aluminio anodizado","col":[["Negro","#1c1c1e"],["Morado","#6b4fa0"]],"mount":"gasket (juntas PORON)","plates":[],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio","ang":null,"kg":1.38,"front":null,"stab":{"inc":null,"brand":null,"type":null,"lube":null},"foam":["juntas PORON"],"price":86,"cur":"€","note":"Kit de aluminio barato con rueda y batería enorme, aunque Leobog da muy pocos datos técnicos (placa, estabilizadores y firmware sin confirmar).","src":["https://www.whatgeek.com/es/collections/keyboards-for-pc-mac/products/leobog-hi8-wireless-rgb-aluminum-diy-kit","https://keeb-finder.com/keyboards/compare/leobog-hi8-wireless-rgb-aluminum-diy-kit-vs-monka-a75-tri-mode-wireless-mechanical-keyboard-gaming-keyboard"],"v":1,"px":0,"pb":"79,99 $ en WhatGeek (sin IVA) ×0,889 +21% IVA; agotado en WhatGeek a fecha de consulta","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"scr":""},"det":"Carcasa de aluminio de 322×130×33 mm con rueda arriba a la derecha y receptor 2,4 GHz guardado en la parte trasera; sin datos fiables de badge ni peso trasero."},
{"b":"MonsGeek","m":"M2 (QMK)","lay":"96","keys":98,"size":"98k","mat":"alu","matN":"aluminium","fin":"aluminio CNC anodizado","col":[["Negro","#1d1d1f"],["Plata","#c9cbcf"],["Morado","#7a5ca8"]],"mount":"gasket","plates":["PC","POM","FR4"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":2.1,"front":null,"stab":{"inc":true,"brand":"Akko","type":"screw","lube":false},"foam":["espuma de placa","espuma de carcasa 3 mm","IXPE bajo switches","lámina aislante PET"],"price":155,"cur":"€","note":"El 1800 de aluminio más asequible con QMK/VIA, pesado y con estabilizadores de tornillo incluidos, pero solo con cable y pide Alt/Fn de 1,5u en la fila inferior.","src":["https://www.monsgeek.com/product/m2/","https://akkogear.de/en/products/monsgeek-m2-diy-kit"],"v":1,"px":1,"pb":"154,69 € IVA incl. en akkogear.de (Akko Alemania)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"scr":""},"det":"Bloque de aluminio de 391×146×32,7 mm y unos 2,1 kg en barebone; sin peso trasero visible; PC de serie y POM/FR4 opcionales; trae teflón y cinta para mods."},
{"b":"Qwertykeys","m":"Neo60 Core","lay":"60","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodizado o pintura en spray","col":[["Negro","#1c1c1e"],["Plata","#c8cacd"],["Teal","#2f7f7f"],["Gris dorado","#9a8f74"],["Gris","#8a8d91"],["Rojo","#b32630"],["Blanco retro","#e9e4d6"],["Nebula","#3b3f6b"]],"mount":"gasket de PCB u O-ring (sin placa solo gasket)","plates":["fibra de carbono","aluminio","FR4","POM","PP"],"hs":"5-pin","leds":"sin LEDs","flex":false,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"QMK/VIA","ang":8,"kg":1.5,"front":18.2,"stab":{"inc":true,"brand":"Qwertykeys NeoStab","type":"clip","lube":null},"foam":["lámina PE","espuma de PCB","Poron de carcasa"],"price":53,"cur":"€","note":"El 60% de aluminio unibody más barato con peso de acero, gasket y VIA; ideal como opción económica, aunque se fabrica bajo pedido (~12 semanas).","src":["https://divinikey.com/collections/keyboards/products/qwertykeys-neo60-core-keyboard","https://keeb-finder.com/keyboards/neo60-core-60-iso-ansi-mechanical-aluminium-custom-keyboard-kit"],"v":1,"px":0,"pb":"desde 49,50 $ en Divinikey (sin IVA) ×0,889 +21% IVA; configuraciones hasta ~70 $ (PCB tri-modo con 2×2200 mAh)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"large","wf":"colored","t":0,"ind":"none","e":"auto","f":18.2,"a":8,"scr":""},"det":"Carcasa unibody de 292,9×108,8 mm con peso trasero de acero (pintado en negro/plata/dorado, PVD espejo o cobre); sin badge ni RGB; ANSI e ISO."},
{"b":"Chilkey","m":"ND75","lay":"75+screen","keys":null,"size":"75s","mat":"alu","matN":"aluminium","fin":"anodizado (blanco por electroforesis)","col":[["Jet Black","#1b1b1d"],["Pure White","#f2f2f0"],["Mountain Blue","#6e8fb0"],["Elegant Purple","#8e7cb8"]],"mount":"O-ring, gel de sílice o top mount (montaje sin tornillos)","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":false,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":3600,"knob":true,"screen":true,"rgb":"per-key","fw":"software propio","ang":6.5,"kg":1.68,"front":19.2,"stab":{"inc":null,"brand":null,"type":"plate","lube":null},"foam":[],"price":98,"cur":"€","note":"75% de aluminio con pantalla y montaje sin tornillos a precio contenido, disponible en ISO desde tienda europea; el software es solo para Windows.","src":["https://chilkey.com/products/nd75","https://eu.computerorbit.com/products/chilkey-nd75-aluminium-75-keyboard-barebones-kit"],"v":1,"px":1,"pb":"97,95 € IVA incl. en ComputerOrbit EU (ISO, PCB 1,6 mm); blanco 104,95 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"tr","e":"auto","f":19.2,"a":6.5,"scr":"fr"},"det":"Pantalla LCD de estado arriba a la derecha; carcasa de aluminio de 1,68 kg con desmontaje rápido sin tornillos; batería 2×1800 mAh; versiones PCB 1,2 mm flex-cut o 1,6 mm sin flex-cut."},
{"b":"Wuque Studio","m":"Zoom TKL Dyna","lay":"TKL+knob","keys":87,"size":"tklk","mat":"alu","matN":"aluminium","fin":"aluminio 6063 anodizado o electroforesis","col":[["Anodized Black","#1c1c1e"],["GT Silver","#c7c9cc"],["Gunmetal Gray","#55585c"],["Eggplant Purple","#4b2e4f"],["Aquamarine","#6fc7c0"],["Ink Green","#2d4a3e"],["Scarlet Red","#a8232d"],["E-White","#f1f1ef"]],"mount":"top mount partido, O-ring, barra de silicona o gel de sílice (cierre sin tornillos por bolas)","plates":["PC","POM","FR4","aluminio"],"hs":"5-pin","leds":null,"flex":false,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":true,"screen":true,"rgb":"per-key","fw":"QMK/VIA","ang":6.7,"kg":null,"front":18,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":["kit amortiguador estándar (opcional corcho o Poron)"],"price":250,"cur":"€","note":"TKL premium con pantalla intercambiable por pogo pins, rueda, 8K por cable y doble batería; el más caro del grupo pero con stock en Europa.","src":["https://divinikey.com/products/meletrix-zoom-dyna-tkl-keyboard-eggplant-purple","https://www.maxgaming.com/en/barebone/zoom-tkl-dyna-anodized-black"],"v":1,"px":1,"pb":"249,90 € IVA incl. en MaxGaming (Suecia, envío UE), en stock","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"tr","e":"auto","f":18,"a":6.7,"scr":"fr"},"det":"Módulo de pantalla con pogo pins y rueda texturizada arriba a la derecha; 356,5×139×34,2 mm; peso interno (no trasero visible); PCB flex-cut 1,2 mm o sin flex-cut 1,6 mm según versión (la de MaxGaming es sin flex-cut)."},
{"b":"Qwertykeys","m":"QK80 MK2","lay":"TKL+screen","keys":87,"size":"tkl","mat":"alu","matN":"aluminium","fin":"aluminio CNC anodizado o pintado (los pintados con micro-purpurina)","col":[["Anodized Silver","#C9CCD1"],["Anodized Grey","#5E6166"],["Anodized Ice Blue","#BFD8E8"],["Spray-coated White","#F2F1EE"],["Spray-coated Pink","#F3C6D3"]],"mount":"leaf spring (6 láminas preinstaladas) con juntas de silicona y desmontaje por ball-catch","plates":["aluminio","FR4","PC","fibra de carbono","POM"],"hs":"5-pin","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":false,"screen":true,"rgb":"per-key","fw":"QMK/VIA","ang":7,"kg":1.8,"front":19,"stab":{"inc":true,"brand":null,"type":"screw","lube":false},"foam":["PCB foam","case foam","IXPE","PET (solo PCB RGB)","film antiestático"],"price":144,"cur":"€","note":"TKL de aluminio con pantalla LCD y panel de matriz de puntos, leaf spring y doble batería; RGB per-key solo con la PCB flex-cut de 1,2 mm y VIA modificado de QK para la pantalla.","src":["https://www.qwertykeys.com/products/qk80-mk2","https://www.qwertykeys.com/en-es/products/qk80-mk2","https://divinikey.com/collections/keyboard-kits/products/qwertykeys-qk80-mk2-keyboard","https://www.ozokeyboards.com/products/qwertykeys-qk80-mk2-custom-mechanical-keyboard-kit"],"v":1,"px":0,"pb":"134 $ en qwertykeys.com (tienda Spain en USD, envío gratis) → ×0,889 +21% IVA ≈ 144 €; Divinikey 155 $","look":{"b":"back","bs":"silver","bt":"","u":"center","w":"plate","wf":"mirror","t":1,"ind":"tr","e":"chamfer","f":19,"a":7,"scr":"fr"},"det":"Pantalla TFT arriba a la derecha sobre el bloque de navegación y matriz de puntos LED en la fila de funciones; peso trasero de acero inoxidable; badge magnético trasero que hace de tapa del dongle 2,4 GHz; ~1,8 kg sin montar y ~2,2 kg montado."}];
const STABS={
  screw:{n:"Atornillados al PCB (screw-in)",c:"Atornillados",d:"Se fijan al PCB con un tornillo por lado desde abajo. Son los más firmes y los que menos traquetean; para cambiarlos hay que abrir el teclado y sacar el PCB. Ej.: Durock V2, Everglide, TX o Cherry screw-in."},
  clip:{n:"Clip-in al PCB (snap-in)",c:"Clip-in",d:"Entran a presión en los mismos agujeros del PCB, sin tornillos. Se montan en un momento pero pueden moverse algo más que los atornillados. Ej.: Cherry clip-in o NeoStabs."},
  plate:{n:"De placa (plate-mounted)",c:"De placa",d:"Se enganchan a la placa, no al PCB. Muy típicos en kits económicos y gasket: se cambian sin sacar el PCB, pero suelen tener más juego y ruido si no van bien lubricados. No sirven en montajes sin placa."}};
const STAB_PROD=[{"id":"durock_v2","n":"Durock V2 Screw-in (Clear/White/Smokey)","t":"screw","eur":18.95,"ex":1,"lube":false,"note":"El clásico de referencia: sonido limpio y poco ruido de cable una vez lubricado; set 4x2u + 1x6.25u."},{"id":"tx_ap_screw","n":"TX AP Screw-in (Rev.4)","t":"screw","eur":19.4,"ex":0,"lube":false,"note":"AP = 'Almost Perfect': tolerancias muy ajustadas, casi sin wobble ni rattle; base kit 4x2u + 6.25u + 7u ($18)."},{"id":"c3_equalz_v3","n":"C³ Equalz V3 Screw-in","t":"screw","eur":16.1,"ex":0,"lube":false,"note":"Muy buena relación calidad-precio, incluye kit de tuning 'Soulmate' con almohadillas para el holee mod; 4x2u + 6.25u + 7u ($15)."},{"id":"owlab_v3","n":"Owlab Owlstab V3 Screw-in","t":"screw","eur":22.6,"ex":0,"lube":false,"note":"Todo POM con cables 'Liquidmetal' que recuperan la forma; muy suaves y estables; 4x2u + 6.25u o 7u (Ozo, 19,50 GBP)."},{"id":"ws_v31","n":"Wuque Studio WS Stabs V3.1 Screw-in","t":"screw","eur":12.95,"ex":1,"lube":false,"note":"Llevan silicona integrada en el stem y carcasa de TPE, por eso suenan apagados y 'thocky'; set regular 4x2u."},{"id":"gateron_ink","n":"Gateron Ink Screw-in","t":"screw","eur":34.95,"ex":1,"lube":false,"note":"Carcasa del mismo material que los switches Box Ink Black V2 y cables bañados en oro; gama premium; 4x2u + 6.25u + 7u."},{"id":"gmk_screw","n":"GMK Screw-in (PCB)","t":"screw","eur":20.4,"ex":0,"lube":false,"note":"Estabilizadores tipo Cherry de calidad sólida y sobrios, vienen desmontados; 4x2u + 6.25u ($19)."},{"id":"zeal_v2","n":"Zeal Transparent Gold-Plated Screw-in V2","t":"screw","eur":24.2,"ex":0,"lube":false,"note":"Un clásico 'endgame' de toda la vida: carcasa transparente y cables bañados en oro; 4x2u + 6.25u ($22,50)."},{"id":"akko_screw","n":"Akko Screw-in","t":"screw","eur":17.84,"ex":1,"lube":false,"note":"Opción económica con cables bañados en oro y almohadilla de teflón; trae de sobra para teclado completo (9x2u + 6.25u + 7u), sin arandelas."},{"id":"cherry_clip","n":"Cherry Clip-in (PCB)","t":"clip","eur":10.8,"ex":0,"lube":false,"note":"El estándar original de encaje a presión en PCB: barato y fiable pero hay que lubricarlo para quitar el traqueteo; 4x2u + 6.25u + cable 7u ($10)."},{"id":"tx_ap_clip","n":"TX AP Clip-in (Rev.4)","t":"clip","eur":17.5,"ex":0,"lube":false,"note":"La versión clip-in de los 'Almost Perfect' para PCBs sin agujero de tornillo; kit TKL 4x2u + 6.25u + 7u (15 GBP)."},{"id":"everglide_panda_v3","n":"Everglide Panda V3 Plate-mount","t":"plate","eur":11.95,"ex":1,"lube":false,"note":"Los plate-mount baratos más populares, buen sonido tras lubricarlos; set 4x2u + 6.25u."},{"id":"gateron_plate_v2","n":"Gateron Plate-mount V2","t":"plate","eur":12.95,"ex":1,"lube":true,"note":"Vienen lubricados de fábrica (según color), listos para montar en placa; versión Silver para switches de recorrido corto."},{"id":"cherry_plate_gold","n":"Cherry Plate-mount Gold-Plated","t":"plate","eur":20.2,"ex":0,"lube":false,"note":"Cherry auténticos con cables bañados en oro para montar en placa; 4x2u + 6.25u o 7u ($18,75 en Zeal)."}]; // precios medios en € (oct. 2026), juego para 60–75%
const stabProd=()=>STAB_PROD.find(p=>p.id===st.stabModel&&p.t===st.stab)||null;
function stabCount(){const {keys}=buildLayout(st.size,st.std==="iso");let s2=0,sp=0;for(const k of keys){if(k.dev||k.iso)continue;if(k.w>=6)sp++;else if(k.w>=2||k.h>=2)s2++}return{s2,sp}}
function stabLine(){const {s2,sp}=stabCount(),p=[],en=I18N.lang==="en";if(s2)p.push(en?`${s2}× 2u`:`${s2} de 2u`);if(sp)p.push(en?`${sp}× spacebar`:`${sp} de barra espaciadora`);return p.length?p.join(" + "):en?"none":"ninguno"}
// La clave histórica guarda tamaño, formato, material, color, marca y modelo del switch.
function originalSwitch(){return !!st.retail&&st.retailKey.split("|").slice(4).join("|")===st.sw.brand+"|"+st.sw.name}
function stockBuild(){return !!st.retail&&st.retailKey===retailKey()&&!st.kcPrice&&!stabProd()}
function priceInfo(){ // devuelve {total, detalle} sin contar keycaps
  const n=keyCount(buildLayout(st.size,st.std==="iso").keys),s=st.sw,kit=st.kit&&kitByName(st.kit);
  if(st.retail&&!kit){
    const included=originalSwitch(),sw=included?0:n*(s.eur||0),pm=stabProd();
    let txt=`teclado de serie ≈ ${fmtE(st.retail)}`;
    if(sw)txt+=` + ${n} switches nuevos × ${fmtE(s.eur)} = ${fmtE(sw)}`;
    else if(!included)txt+=" + switches sin precio";
    if(pm)txt+=` + stabs ${pm.n} ${fmtE(pm.eur)}`;
    return{total:st.retail+sw+(pm?pm.eur:0),txt}}
  const parts=[];let t=0;
  if(kit){t+=kit.price||0;parts.push(kit.caseOnly?kit.parts.map(([n,e])=>`${I18N.T(n)} ${fmtE(e)}`).join(" + "):`kit ${fmtE(kit.price)}`)}
  if(s.eur){const sw=n*s.eur;t+=sw;parts.push(`${n} switches × ${fmtE(s.eur)} = ${fmtE(sw)}`)}else parts.push("switches sin precio");
  {const pm=stabProd();if(pm){t+=pm.eur;parts.push(`stabs ${pm.n} ${fmtE(pm.eur)}`)}
   else if(!kit||kit.stab.inc===false||kit.stab.inc==null){t+=STAB_EUR[st.stab];parts.push(`stabs ${fmtE(STAB_EUR[st.stab])}`)}else parts.push("stabs incluidos")}
  return{total:t,txt:(kit?"":"sin carcasa/PCB (elige un kit) · ")+parts.join(" + ")}}
function kitByName(n){return KITS.find(k=>`${k.b} ${k.m}`===n)}
function kitRows(k){const t=I18N.T,na=x=>x==="n/a",num=(x,u)=>x==null?"—":na(x)?"no aplica":String(x).replace(".",I18N.dec)+u;
  return[["Layout",`${k.lay}${k.keys?` · ${k.keys} teclas`:""}`],["Carcasa",`${{aluminium:"Aluminio",plastic:"Plástico",acrylic:"Acrílico",polycarbonate:"Policarbonato",mixed:"Mixta"}[k.matN]||k.matN}${k.fin&&k.fin!=="n/a"?` · ${k.fin}`:""}`],
    ["Montaje",t(k.mount)||"—"],["Placas",k.plates.length?k.plates.map(t).join(", "):"—"],
    ["PCB",[k.hs&&(/hot-?swap|solder|magn/i.test(k.hs)?t(k.hs):`hot-swap ${t(k.hs)}`),t(k.leds),k.flex===true?"flex cuts":k.flex===false?"sin flex cuts":null].filter(Boolean).join(" · ")||"—"],
    ["Conexión",`${t(k.conn)||"—"}${k.bat&&!na(k.bat)?` · ${k.bat} mAh`:""}`],["Extras",[k.knob&&"rueda",k.screen&&"pantalla",k.rgb!=="none"&&("RGB "+({"per-key":"por tecla",underglow:"underglow","side light":"lateral"}[k.rgb]||k.rgb))].filter(Boolean).join(" · ")||"—"],
    ["Firmware",t(k.fw)||"—"],["Ángulo / peso",`${num(k.ang,"°")} · ${num(k.kg," kg")}${k.front?` · frontal ${num(k.front," mm")}`:""}`],
    ["Stabs",k.stab.inc===false?"No incluidos":`${k.stab.type?STABS[k.stab.type].c:"tipo sin confirmar"}${k.stab.brand?` · ${t(k.stab.brand)}`:""}${k.stab.lube?" · prelubricados":""}`],
    ["Espumas",k.foam.length?k.foam.map(t).join(", "):"—"],
    ...(k.det?[["Detalles",t(k.det)]]:[]),["Precio",k.price==null?"—":`${k.px?"":"≈ "}${fmtE(k.price)} (${t(k.caseOnly?"carcasa + PCB + placa":"barebone")}) · ${t(k.pb)}`]]}
function renderKitCard(){const k=KITS[+$("#kitSel").value];const box=$("#kitCard");box.textContent="";if(!k)return;
  const h=document.createElement("b");h.textContent=`${k.b} ${k.m}`;box.appendChild(h);
  if(!k.v){const w=document.createElement("span");w.className="tag";w.textContent="datos sin contrastar";box.appendChild(w)}
  const p=document.createElement("p");p.className="hint";p.textContent=I18N.T(k.note);box.appendChild(p);
  if(k.caseOnly){const w=document.createElement("p");w.className="kitwarn";const ps=k.parts.map(([n,e])=>`${I18N.T(n)} ${fmtE(e)}`).join(" + ");
    w.innerHTML=I18N.lang==="en"?"<b>Case only:</b> the PCB"+(k.parts.length>2?" and the plate":"")+" are bought separately. The price already includes them: "+ps+".":"<b>Solo carcasa:</b> la PCB"+(k.parts.length>2?" y la placa":"")+" se compran aparte. El precio ya las suma: "+ps+".";box.appendChild(w)}
  const cs=document.createElement("div");cs.className="kitcols";k.col.forEach(([n,hx],i)=>{const b=document.createElement("button");b.className="sw";b.style.background=hx;b.title=n;b.setAttribute("aria-label",n);b.setAttribute("aria-pressed",String(i===(KITCOL[k.m]||0)));b.addEventListener("click",()=>{KITCOL[k.m]=i;renderKitCard()});cs.appendChild(b)});
  const cn=document.createElement("small");cn.textContent=k.col[KITCOL[k.m]||0][0];cs.appendChild(cn);box.appendChild(cs);
  const dl=document.createElement("dl");for(const [a,b] of kitRows(k)){const dt=document.createElement("dt");dt.textContent=a;const dd=document.createElement("dd");dd.textContent=b;dl.append(dt,dd)}box.appendChild(dl);
  {const bl=document.createElement("div");bl.className="buyk";bl.append("Buscar: ");bl.appendChild(buyLinks(`${k.b} ${k.m} barebone`,"sm"));box.appendChild(bl)}
  if(k.src.length){const sr=document.createElement("div");sr.className="hint";sr.append("Fuentes: ");k.src.forEach((u,i)=>{const a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";a.textContent=(new URL(u)).hostname.replace(/^www\./,"");sr.append(a);if(i<k.src.length-1)sr.append(" · ")});box.appendChild(sr)}}
const KITCOL={};
function kitState(i,base){const k=KITS[i];if(!k)return null;const col=k.col[KITCOL[k.m]||0][1],s=cloneSt(base||DEFAULT);
  Object.assign(s,{size:k.size,material:k.mat,caseColor:"#"+hex6(col),floating:false,media:false,wrist:false,sideLight:k.rgb==="side light",rgb:k.rgb!=="none",kit:`${k.b} ${k.m}`,name:`${k.b} ${k.m}`,retail:0,retailKey:""});
  s.look=Object.assign({},DEFAULT.look,{w:"none"},k.look||{});delete s.look.k;
  if(k.stab.type)s.stab=k.stab.type;s.stabModel="";
  s.plat=/magn/i.test(k.hs||"")?"he":"mx";withSt(s,()=>ensureCompat(true));return s}
function applyKit(i){const k=KITS[i];if(!k)return;const old=`${st.sw.brand} ${st.sw.name}`;replaceSt(kitState(i,st));const nw=`${st.sw.brand} ${st.sw.name}`;
  K3.refit=true;render();const back=st.look.w!=="none"||st.look.b==="back";
  toast(I18N.lang==="en"?`${k.b} ${I18N.T(k.m)} built: ${old!==nw?`${old} doesn't work on this keyboard, changed to ${nw}; `:"your switches and "}keycaps are kept${back?" · choose the Back view in 3D to see the weight and the USB":""}`
    :`${k.b} ${k.m} montado: ${old!==nw?`${old} no vale en este teclado, cambiado a ${nw}; `:"tus switches y "}keycaps se mantienen${back?" · elige la vista Trasera en 3D para ver el peso y el USB":""}`)}
function presetState(i,vi,base){
  const pr=PRESETS[i];if(!pr)return null;const [brand,model,cfg0]=pr;
  const vv=cfg0.vars&&cfg0.vars[vi|0],cfg=Object.assign({},cfg0,vv?Object.fromEntries(Object.entries(vv).filter(([k])=>k!=="n"&&k!=="c")):{});delete cfg.vars;
  const s=cloneSt(base||DEFAULT);
  Object.assign(s,{profile:"cherry",rgb:false,keyOv:{},accEsc:false,accEnter:false,accArrows:false,spaceColor:"alpha",view:"caps",legendPos:"corner",
    legStyle:"print",capMat:"PBT",floating:false,media:false,wrist:false,sideLight:false,rgbMode:"wave",rgbColor:"#ffffff",screen:"clock",stab:"plate",stabModel:"",kana:"off",kanaCol:"",kit:""},JSON.parse(JSON.stringify(cfg)),{name:`${brand} ${model}`});
  s.look=Object.assign({},DEFAULT.look,{w:"none"},cfg.look||{});delete s.look.k;s.grad=Object.assign({},DEFAULT.grad);s.pat=Object.assign({},DEFAULT.pat);s.kcPrice=0;
  s.plat=platOfSw(s.sw);
  delete s.info;delete s.lookInfo;s.retail=cfg.price||0;delete s.price;delete s.priceX;s.retailKey=withSt(s,retailKey);return s}
function applyPreset(i,vi){
  const pr=PRESETS[i];if(!pr)return;const [brand,model,cfg0]=pr,vv=cfg0.vars&&cfg0.vars[vi|0];
  replaceSt(presetState(i,vi,st));K3.refit=true;
  $("#presetHint").textContent=presetInfo(pr);
  render();toast(`${brand} ${model}${vv&&vi?" ("+vv.n+")":""} cargado con su configuración de serie`);
}
function presetInfo(pr){const c=pr[2],f=[],t=I18N.T,en=I18N.lang==="en",prof=PROFILES[c.profile||"cherry"].n;
  f.push(en?`${c.capMat||"PBT"} keycaps${c.legStyle==="shine"?" with backlit legends":""}, ${prof} profile`:`Keycaps ${c.capMat||"PBT"}${c.legStyle==="shine"?" con leyendas retroiluminadas":""}, perfil ${prof}`);
  if(c.floating)f.push("teclas flotantes");if(c.media)f.push("multimedia con rueda");if(c.sideLight)f.push("luces laterales");if(c.wrist)f.push("reposamuñecas");
  if(!c.rgb)f.push("sin RGB");else if(c.rgbMode==="rows")f.push("luz fija por filas");else if(c.rgbMode==="solid")f.push("luz de un color");
  if(en)return`Stock: ${f.map(t).join(", ")}.${c.info?" "+t(c.info):""}${c.lookInfo?" "+t(c.lookInfo):""} Price in Spain ${c.priceX?"":"approx. "}${fmtE(c.price)}. Colors approximated from photos and official spec sheets.`;
  return`De serie: ${f.join(", ")}.${c.info?" "+c.info:""}${c.lookInfo?" "+c.lookInfo:""} Precio en España ${c.priceX?"":"aprox. "}${fmtE(c.price)}. Colores aproximados a partir de fotos y fichas oficiales.`}
function retailKey(){return [st.size,st.std,st.material,st.caseColor,st.sw.brand,st.sw.name].join("|")}

/* ============ estado ============ */
const DEFAULT={name:I18N.T("Mi teclado"),size:"65",std:I18N.lang==="en"?"ansi":"iso",lang:I18N.lang,material:"alu",caseColor:"#4a4d52",
  sw:Object.assign({},BASE_SW.find(x=>x.name==="Oil King")),themeName:"Carbón",theme:Object.assign({},THEMES[0][1]),
  profile:"cherry",legendPos:"corner",spaceColor:"alpha",accEsc:true,accEnter:true,accArrows:false,view:"caps",mode:"2d",bg:0,keyOv:{},screen:"clock",rgb:false,
  legStyle:"print",capMat:"PBT",floating:false,media:false,wrist:false,sideLight:false,rgbMode:"wave",rgbColor:"#ffffff",stab:"screw",stabModel:"",kit:"",retail:0,retailKey:"",plat:"mx",kana:"off",kanaCol:"",
  grad:{on:false,c1:"#ff7a59",c2:"#8a5cff",c3:"",dir:"h",leg:"auto"},pat:{id:"none",col:"#ffffff",op:.7},kcPrice:0,
  look:{b:"none",bs:"silver",bt:"",u:"left",w:"plate",wf:"mirror",t:0,ind:"none",e:"auto",f:0,a:0,scr:"",sh:"",c2:""}};
const LOOK_OPT={b:["none","tr","tc","tl","br","arrows","front","back","space"],bs:["silver","gold","black","printed","light"],u:["left","center","right","sl","sr","front"],w:["none","bar","plate","large","glass"],wf:["mirror","brushed","pvd","colored"],ind:["none","tr","arrows","esc"],e:["auto","chamfer","diamond","round","sharp"],sh:["","split","evo","evo75","halo","skel","skel2","retro","rails"],scr:["","fr","frk","under","key","top","end"]};
const VERSION="v42 · dic 2026";
let st=JSON.parse(JSON.stringify(DEFAULT));
const swF={q:"",type:"all",brand:""};

function encodeState(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function decodeState(s){try{const o=JSON.parse(decodeURIComponent(escape(atob(s))));return sanitize(o)}catch(e){return null}}
function sanitize(o){
  if(!o||Array.isArray(o)||typeof o!=="object"||!Object.keys(DEFAULT).some(k=>Object.prototype.hasOwnProperty.call(o,k)))return null;
  const n=JSON.parse(JSON.stringify(DEFAULT));
  for(const k in n){if(Object.prototype.hasOwnProperty.call(o,k)&&o[k]!==null&&typeof o[k]===typeof n[k]&&(typeof n[k]!=="object"||!Array.isArray(o[k])))n[k]=o[k]}
  if(!Object.prototype.hasOwnProperty.call(SIZES,n.size))n.size=DEFAULT.size;
  if(!["iso","ansi"].includes(n.std))n.std="iso";
  if(!["es","en"].includes(n.lang))n.lang="es";
  if(!Object.prototype.hasOwnProperty.call(MATERIALS,n.material))n.material="alu";
  if(!Object.prototype.hasOwnProperty.call(PROFILES,n.profile))n.profile="cherry";
  if(!["alpha","mod","accent"].includes(n.spaceColor))n.spaceColor="alpha";
  if(!["corner","center","top","front"].includes(n.legendPos))n.legendPos="corner";
  if(!["off","sub","mono"].includes(n.kana))n.kana="off";
  n.kanaCol=/^#[0-9a-f]{6}$/i.test(n.kanaCol||"")?n.kanaCol:"";
  if(!["print","shine"].includes(n.legStyle))n.legStyle="print";
  if(!["PBT","ABS","PUD","JEL"].includes(n.capMat))n.capMat="PBT";
  {const g=o.grad&&typeof o.grad==="object"?o.grad:{};n.grad={on:!!g.on,c1:"#"+hex6(g.c1||DEFAULT.grad.c1),c2:"#"+hex6(g.c2||DEFAULT.grad.c2),c3:g.c3?"#"+hex6(g.c3):"",dir:["h","v","d","c"].includes(g.dir)?g.dir:"h",leg:g.leg==="theme"?"theme":"auto"};
   const p=o.pat&&typeof o.pat==="object"?o.pat:{};n.pat={id:Object.prototype.hasOwnProperty.call(PATTERNS,p.id)?p.id:"none",col:"#"+hex6(p.col||"#ffffff"),op:Math.max(.1,Math.min(1,Number(p.op)||.7))};
   n.kcPrice=Number(n.kcPrice)>0&&Number(n.kcPrice)<300?Number(n.kcPrice):0}
  if(!["wave","rows","solid"].includes(n.rgbMode))n.rgbMode="wave";
  n.rgbColor="#"+hex6(n.rgbColor);
  if(!["screw","clip","plate"].includes(n.stab))n.stab="screw";
  n.stabModel=STAB_PROD.some(p=>p.id===n.stabModel&&p.t===n.stab)?n.stabModel:"";
  if(n.size==="60k")n.size="60";
  n.kit=String(n.kit).slice(0,80);
  if(!Object.prototype.hasOwnProperty.call(PLAT,n.plat))n.plat=platOfSw(n.sw);
  {const l=o.look&&typeof o.look==="object"?o.look:{},d=DEFAULT.look;n.look={};
   for(const k in LOOK_OPT)n.look[k]=LOOK_OPT[k].includes(l[k])?l[k]:d[k];
   n.look.bt=String(l.bt||"").slice(0,16);n.look.t=Math.max(0,Math.min(3,Math.round(Number(l.t)||0)));
   n.look.f=Number(l.f)>=12&&Number(l.f)<=40?Number(l.f):0;n.look.c2=/^#[0-9a-f]{6}$/i.test(l.c2||"")?l.c2:"";n.look.a=Number(l.a)>0&&Number(l.a)<=15?Number(l.a):0}
  if(!["caps","switches"].includes(n.view))n.view="caps";
  if(!["2d","3d"].includes(n.mode))n.mode="2d";
  if(!["clock","name","img","off"].includes(n.screen))n.screen="clock";
  if(!(Number.isInteger(n.bg)&&n.bg>=0&&n.bg<BGS.length))n.bg=0;
  n.caseColor="#"+hex6(n.caseColor);
  n.theme=Object.fromEntries(Object.keys(DEFAULT.theme).map(c=>[c,"#"+hex6(n.theme[c]||DEFAULT.theme[c])]));
  const s=n.sw||{};n.sw={brand:String(s.brand||"?").slice(0,40),name:String(s.name||"?").slice(0,60),type:Object.prototype.hasOwnProperty.call(TYPES,s.type)?s.type:"L",force:s.force==null?null:(Number(s.force)||null),travel:Number(s.travel)||0,pre:s.pre==null?null:Number(s.pre),stem:"#"+hex6(s.stem),housing:Object.prototype.hasOwnProperty.call(HOUSING,s.housing)?s.housing:"k",bottom:s.bottom==null?null:(Number(s.bottom)||null),v:s.v?1:0,note:String(s.note||"").slice(0,60),eur:Number(s.eur)>0&&Number(s.eur)<20?Number(s.eur):null,ex:s.ex?1:0};
  if(s.stock===1)n.sw.stock=1;
  n.retail=Number(n.retail)>0&&Number(n.retail)<2000?Number(n.retail):0;n.retailKey=String(n.retailKey).slice(0,80);
  n.name=String(n.name).slice(0,60);
  n.themeName=String(n.themeName).slice(0,50);
  n.keyOv=cleanOv(o.keyOv);
  return n;
}
function cleanOv(src){
  const out={};if(!src||typeof src!=="object")return out;let c=0;
  for(const id in src){if(c>=250)break;const v=src[id];if(!v||typeof v!=="object"||!/^[a-z0-9_]{1,16}$/.test(id))continue;
    out[id]={cap:"#"+hex6(v.cap),leg:"#"+hex6(v.leg)};if(v.txt)out[id].txt=String(v.txt).slice(0,12);if(typeof v.art==="string"&&(ART_IDS.has(v.art)||/^img:[a-z0-9]{1,14}$/.test(v.art)))out[id].art=v.art;c++}
  return out;
}

/* ============ dibujo ============ */
function lg(defs,id,stops){const g=el("linearGradient",{id,x1:0,y1:0,x2:0,y2:1},defs);for(const [o,c,a] of stops)el("stop",{offset:o,"stop-color":c,"stop-opacity":a},g);return g}
function txt(p,x,y,s,size,fill,anchor,weight){const t=el("text",{x,y,"font-size":size,fill,"text-anchor":anchor||"start","font-weight":weight||500,"font-family":FONT},p);t.textContent=s;return t}
function isoPts(x,y,U,L,T,Rr,B){return [[L,T],[1.5*U-Rr,T],[1.5*U-Rr,2*U-B],[.25*U+L,2*U-B],[.25*U+L,U-B],[L,U-B]].map(([a,b])=>(x+a).toFixed(2)+","+(y+b).toFixed(2)).join(" ")}

const RGB_PAL=["#ff2d55","#ff9f0a","#ffd60a","#30d158","#0ac8ff","#5e5ce6","#bf5af2","#ff2d55"],ROW_PAL=["#ffffff","#ff3b30","#ffa51f","#30d158","#0a84ff","#bf5af2"];
function mixHex(a,b,t){const A=[0,2,4].map(i=>parseInt(hex6(a).slice(i,i+2),16)),B=[0,2,4].map(i=>parseInt(hex6(b).slice(i,i+2),16));return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")}
function rgbAt(fx,fy){ // color de la luz en un punto del teclado (0..1)
  if(st.rgbMode==="solid")return"#"+hex6(st.rgbColor);
  if(st.rgbMode==="rows")return ROW_PAL[Math.max(0,Math.min(ROW_PAL.length-1,Math.floor(fy*ROW_PAL.length)))];
  const p=RGB_PAL,t=Math.max(0,Math.min(1,fx))*(p.length-1),i=Math.min(p.length-2,Math.floor(t));return mixHex(p[i],p[i+1],t-i);
}
function rgbCanvas(w,h){ // mapa de la luz (sirve para 2D y 3D)
  const cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d");
  if(st.rgbMode==="solid"){c.fillStyle=rgbAt(0,0);c.fillRect(0,0,w,h)}
  else if(st.rgbMode==="rows"){const n=ROW_PAL.length;ROW_PAL.forEach((col,i)=>{c.fillStyle=col;c.fillRect(0,Math.floor(i*h/n),w,Math.ceil(h/n)+1)})}
  else{const g=c.createLinearGradient(0,0,w,0);RGB_PAL.forEach((col,i,a)=>g.addColorStop(i/(a.length-1),col));c.fillStyle=g;c.fillRect(0,0,w,h)}
  return cv;
}
function rgbKeyCanvas(keys,W,H,ppu){ // luz solo alrededor de cada tecla (como los LED reales), no una placa entera iluminada
  const cw=Math.round(W*ppu),ch=Math.round(H*ppu),cv=rgbCanvas(cw,ch),c=cv.getContext("2d");
  const q=5,m=document.createElement("canvas");m.width=Math.ceil(W*q);m.height=Math.ceil(H*q);const mc=m.getContext("2d");mc.fillStyle="#fff";
  for(const k of keys){if(k.dev)continue;const r=k.iso?[[k.x,k.y,1.5,1],[k.x+.25,k.y+1,1.25,1]]:[[k.x,k.y,k.w,k.h]];
    for(const [x,y,w,h] of r)mc.fillRect((x+.08)*q,(y+.08)*q,(w-.16)*q,(h-.16)*q)}
  c.globalCompositeOperation="destination-in";c.imageSmoothingEnabled=true;c.drawImage(m,0,0,cw,ch);return cv} // el escalado suaviza el borde
let KB_WH=[15,5];
const PATTERNS={none:"Sin estampado",web:"Telaraña",marble:"Mármol / perla",glitch:"Glitch cyberpunk",circuit:"Circuito",stars:"Estrellas / galaxia",waves:"Olas",sakura:"Pétalos de sakura",camo:"Camuflaje",grid:"Rejilla retro",stripes:"Rayas diagonales"};
function patCanvas(W,H,ppu){const P=st.pat;if(!P||P.id==="none")return null;const key=[P.id,P.col,W,H,ppu].join("|");if(patCanvas.k===key)return patCanvas.cv;
  const cw=Math.round(W*ppu),ch=Math.round(H*ppu),cv=document.createElement("canvas");cv.width=cw;cv.height=ch;const c=cv.getContext("2d");
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const col=P.col;c.strokeStyle=col;c.fillStyle=col;c.lineCap="round";
  if(P.id==="web"){const cx=cw*.12,cy=ch*.18,R2=Math.hypot(cw,ch),n=22,ang=[];for(let i=0;i<n;i++)ang.push(i/n*Math.PI*2+rnd()*.15);
    c.lineWidth=Math.max(1,ppu*.035);ang.forEach(a=>{c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*R2,cy+Math.sin(a)*R2);c.stroke()});
    for(let r=ppu*.5;r<R2;r*=1.32){c.beginPath();ang.forEach((a,i)=>{const a2=ang[(i+1)%n],rr=r*(.92+rnd()*.12),mx=cx+Math.cos((a+a2)/2)*rr*.9,my=cy+Math.sin((a+a2)/2)*rr*.9;
      if(!i)c.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);c.quadraticCurveTo(mx,my,cx+Math.cos(a2)*rr,cy+Math.sin(a2)*rr)});c.stroke()}}
  else if(P.id==="marble"){const im=c.createImageData(cw,ch),[r,g,b]=[0,2,4].map(i=>parseInt(hex6(col).slice(i,i+2),16));
    for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const u=x/ppu,v=y/ppu,s2=Math.sin(u*1.3+3*Math.sin(v*.9+Math.sin(u*.45)*1.6)+1.7*Math.sin((u+v)*.35));const a=Math.max(0,1-Math.abs(s2)*4.5);const i=(y*cw+x)*4;im.data[i]=r;im.data[i+1]=g;im.data[i+2]=b;im.data[i+3]=a*255}
    c.putImageData(im,0,0)}
  else if(P.id==="glitch"){for(let i=0;i<70;i++){const y=rnd()*ch,h=ppu*(.03+rnd()*.12),x=rnd()*cw,w=ppu*(.5+rnd()*4);c.fillStyle=rnd()<.5?col:"#ff2a6d";c.globalAlpha=.5+rnd()*.5;c.fillRect(x,y,w,h)}c.globalAlpha=1}
  else if(P.id==="circuit"){c.lineWidth=Math.max(1,ppu*.04);for(let i=0;i<60;i++){let x=Math.round(rnd()*W*2)/2*ppu,y=Math.round(rnd()*H*2)/2*ppu;c.beginPath();c.moveTo(x,y);
      for(let j=0;j<4;j++){if(j%2){x+=(rnd()-.5)*ppu*3}else{y+=(rnd()-.5)*ppu*2}c.lineTo(x,y)}c.stroke();c.beginPath();c.arc(x,y,ppu*.07,0,Math.PI*2);c.fill()}}
  else if(P.id==="stars"){for(let i=0;i<5;i++){const x=rnd()*cw,y=rnd()*ch,rr=ppu*(1.5+rnd()*2.5),gr=c.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,col);gr.addColorStop(1,"rgba(0,0,0,0)");c.globalAlpha=.25;c.fillStyle=gr;c.fillRect(x-rr,y-rr,rr*2,rr*2)}
    c.globalAlpha=1;c.fillStyle=col;for(let i=0;i<W*H*9;i++){c.globalAlpha=.4+rnd()*.6;c.beginPath();c.arc(rnd()*cw,rnd()*ch,ppu*(.012+rnd()*.03),0,Math.PI*2);c.fill()}c.globalAlpha=1}
  else if(P.id==="waves"){c.lineWidth=Math.max(1,ppu*.05);for(let y0=-ppu;y0<ch+ppu;y0+=ppu*.42){c.beginPath();for(let x=0;x<=cw;x+=4){const y=y0+Math.sin(x/ppu*1.6+y0/ppu)*ppu*.16;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}}
  else if(P.id==="sakura"){for(let i=0;i<W*H*1.1;i++){const x=rnd()*cw,y=rnd()*ch,rr=ppu*(.08+rnd()*.12),rot=rnd()*6;c.globalAlpha=.55+rnd()*.45;
      for(let p=0;p<5;p++){const a=rot+p/5*Math.PI*2;c.beginPath();c.ellipse(x+Math.cos(a)*rr,y+Math.sin(a)*rr,rr*.9,rr*.55,a,0,Math.PI*2);c.fill()}}c.globalAlpha=1}
  else if(P.id==="camo"){const cols=[col,shade(col,.25),shade(col,-.25)];for(let i=0;i<W*H*2.2;i++){c.fillStyle=cols[i%3];c.beginPath();const x=rnd()*cw,y=rnd()*ch;
      for(let a=0;a<=12;a++){const an=a/12*Math.PI*2,rr=ppu*(.35+rnd()*.35);a?c.lineTo(x+Math.cos(an)*rr*1.4,y+Math.sin(an)*rr):c.moveTo(x+Math.cos(an)*rr*1.4,y+Math.sin(an)*rr)}c.fill()}}
  else if(P.id==="grid"){c.lineWidth=Math.max(1,ppu*.03);for(let x=0;x<=cw;x+=ppu*.5){c.beginPath();c.moveTo(x,0);c.lineTo(x,ch);c.stroke()}for(let y=0;y<=ch;y+=ppu*.5){c.beginPath();c.moveTo(0,y);c.lineTo(cw,y);c.stroke()}}
  else if(P.id==="stripes"){c.lineWidth=ppu*.18;for(let x=-ch;x<cw+ch;x+=ppu*.55){c.beginPath();c.moveTo(x,ch);c.lineTo(x+ch,0);c.stroke()}}
  patCanvas.k=key;patCanvas.cv=cv;return cv}
function legColor(k,leg){ // leyendas retroiluminadas: con la luz encendida toman el color del LED
  if(st.legStyle!=="shine"||!st.rgb||st.view==="switches")return leg;
  const fx=(k.x+(k.w||1)/2)/KB_WH[0],fy=(k.y+(k.h||1)/2)/KB_WH[1],c=rgbAt(fx,fy);
  return lum(capColors(k).cap)>.6?shade(c,-.32):mixHex(c,"#ffffff",.3); // sobre keycaps claras la luz se ve como color saturado, no blanco
}
function gradAt(k){const g=st.grad,W=KB_WH[0],H=KB_WH[1],fx=(k.x+(k.w||1)/2)/W,fy=(k.y+(k.h||1)/2)/H;
  let t=g.dir==="v"?fy:g.dir==="d"?(fx*.7+fy*.3):g.dir==="c"?Math.min(1,Math.hypot(fx-.5,(fy-.5)*.6)*2.2):fx;t=Math.max(0,Math.min(1,t));
  return g.c3?(t<.5?mixHex(g.c1,g.c2,t*2):mixHex(g.c2,g.c3,(t-.5)*2)):mixHex(g.c1,g.c2,t)}
function capColors(k){
  const ov=st.keyOv&&st.keyOv[k.id];if(ov)return{cap:ov.cap,leg:ov.leg};
  if(st.grad&&st.grad.on){const cap=gradAt(k),T0=st.theme;let c0=keyClass(k.id);
    const leg=st.grad.leg==="theme"?(c0==="mod"?T0.modLeg:T0.alphaLeg):(lum(cap)>.55?"#2a2a2e":"#f6f6f6");return{cap,leg}}
  const T=st.theme;let c=keyClass(k.id);
  if(k.id==="space")c=st.spaceColor;
  if(st.accEsc&&k.id==="esc")c="accent";
  if(st.accEnter&&(k.id==="enter"||k.id==="kpenter"))c="accent";
  if(st.accArrows&&ARROWS[k.id])c="accent";
  return c==="accent"?{cap:T.accent,leg:T.accentLeg}:c==="mod"?{cap:T.mod,leg:T.modLeg}:{cap:T.alpha,leg:T.alphaLeg};
}
function drawKey(p,k,x,y,U){
  const P=PROFILES[st.profile],g=1.5,{cap:cap0,leg}=capColors(k),ov0=st.keyOv[k.id],ra=ov0&&ov0.art&&artById(ov0.art),resin2=ra&&!ra.img&&!ra.print;
  const cap=resin2?"#e3eaf0":cap0; // artisan de resina: keycap transparente
  const side=st.capMat==="PUD"?(st.rgb?mixHex(rgbAt((k.x+(k.w||1)/2)/KB_WH[0],(k.y+(k.h||1)/2)/KB_WH[1]),"#ffffff",.55):"#e9ecef"):st.capMat==="JEL"?shade(cap,-.08):shade(cap,-.2),top=shade(cap,.06),grp=el("g",{"data-id":k.id,opacity:st.capMat==="JEL"?.82:1},p);
  let ix,iy,iw,ih;
  if(k.iso){
    const d=g+P.ro;
    el("polygon",{points:isoPts(x,y,U,d,d,d,d),fill:side,stroke:side,"stroke-width":P.ro*2,"stroke-linejoin":"round"},grp);
    const ri=P.ri,pts=isoPts(x,y,U,g+P.l+ri,g+P.t+ri,g+P.r+ri,g+P.b+ri);
    el("polygon",{points:pts,fill:top,stroke:top,"stroke-width":ri*2,"stroke-linejoin":"round"},grp);
    el("polygon",{points:pts,fill:"url(#capGloss)"},grp);
    el("polygon",{points:pts,fill:"url(#dishSph)"},grp);
    if(st.pat.id!=="none")el("polygon",{points:pts,fill:"url(#kbPat)",opacity:st.pat.op},grp);
    ix=x+g+P.l;iy=y+g+P.t;iw=1.5*U-2*g-P.l-P.r;ih=U-2*g-P.t-P.b;
  }else{
    const w=k.w*U,h=k.h*U;
    el("rect",{x:x+g,y:y+g,width:w-2*g,height:h-2*g,rx:P.ro,fill:side},grp);
    ix=x+g+P.l;iy=y+g+P.t;iw=w-2*g-P.l-P.r;ih=h-2*g-P.t-P.b;
    el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:top},grp);
    el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:"url(#capGloss)"},grp);
    el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:P.cyl&&k.h<2?"url(#dishCyl)":"url(#dishSph)"},grp);
    if(st.pat.id!=="none"&&!(st.keyOv[k.id]&&st.keyOv[k.id].art))el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:"url(#kbPat)",opacity:st.pat.op},grp);
  }
  const ov=st.keyOv[k.id],art=ov&&artById(ov.art);
  if(resin2){const cvv=resinCloud(cap0,(k.id.length*131)%997+1,k.iso?1.25:k.w,k.iso?1:k.h);cvv._u=cvv._u||cvv.toDataURL();
    const id="rc"+(++CLIPN),cp=el("clipPath",{id},grp);if(k.iso)el("polygon",{points:isoPts(x,y,U,g,g,g,g)},cp);else el("rect",{x:x+g,y:y+g,width:k.w*U-2*g,height:k.h*U-2*g,rx:P.ro},cp);
    const im=el("image",{x:x+g,y:y+g,width:(k.iso?1.5:k.w)*U-2*g,height:(k.iso?2:k.h)*U-2*g,preserveAspectRatio:"none","clip-path":`url(#${id})`},grp);im.setAttribute("href",cvv._u)}
  if(art){drawArt2D(grp,art,ix,iy,iw,ih);if(resin2)el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:"url(#capGloss)"},grp);return}
  const lc=legColor(k,leg);
  if(st.legendPos==="front"){drawFront(grp,k,x,y,U,ix,iw,iy+ih,lc);return}
  drawLegend(grp,k,ix,iy,iw,ih,lc);
}
function drawFront(p,k,x,y,U,ix,iw,yTop,c){ // leyenda impresa en la cara frontal de la tecla
  const L=keyLegend(k);if(!L)return;
  const yb=k.iso?yTop+(y+2*U-1.5-yTop)/2+2.5:yTop+(y+(k.h||1)*U-1.5-yTop)/2+2.6;
  let s=L.t==="mod"?L.m:L.t==="sym"?(L.s?L.s+" "+L.b:L.b):L.t==="letter"?L.b:L.m;if(L.k)s+=" "+L.k;
  let fs=7.2;const w=s.length*fs*.58;if(w>iw-2)fs=Math.max(5,fs*(iw-2)/w);
  const t=txt(p,ix+iw/2,yb,s,fs,c,"middle",600);if(L.k||L.t==="kana")t.setAttribute("font-family",KFONT);
}
let CLIPN=0;
function drawArt2D(p,a,ix,iy,iw,ih){
  if(a.img){const id="ac"+(++CLIPN),cp=el("clipPath",{id},p);el("rect",{x:ix,y:iy,width:iw,height:ih,rx:5},cp);
    const im=el("image",{x:ix,y:iy,width:iw,height:ih,preserveAspectRatio:"xMidYMid slice","clip-path":`url(#${id})`},p);im.setAttribute("href",a.img);
    el("rect",{x:ix,y:iy,width:iw,height:ih,rx:5,fill:"url(#capGloss)"},p);return}
  const [vw,vh]=a.vb||[100,100],rot=!!a.vb&&ih>iw*1.2,sc=(rot?Math.min(ih/vw,iw/vh):Math.min(iw/vw,ih/vh))*.96;
  const g=el("g",{transform:`translate(${(ix+iw/2).toFixed(2)} ${(iy+ih/2).toFixed(2)})${rot?" rotate(-90)":""} scale(${sc.toFixed(4)}) translate(${-vw/2} ${-vh/2})`},p);
  a.L.forEach(([d,c,o],i)=>{
    if(!/Z/i.test(d)){el("path",{d,fill:"none",stroke:c,"stroke-width":a.print?4:2.5,"stroke-linecap":"round","stroke-linejoin":"round"},g);return}
    if(i===0&&!a.print)el("path",{d,fill:shade(c,-.45),transform:"translate(0 3.5)",opacity:.75},g);
    const e=el("path",{d,fill:c,"fill-rule":"evenodd"},g);if(o)e.setAttribute("opacity",o);
    if(!a.print&&!o&&c.toLowerCase()!==String(a.base).toLowerCase())el("path",{d,fill:"url(#artShine)","fill-rule":"evenodd"},g); // volumen de resina
  });
  if(!a.print)el("rect",{x:ix,y:iy,width:iw,height:ih*.45,rx:4,fill:"#ffffff",opacity:.07},p);
}
function keyLegend(k){
  const ov=st.keyOv&&st.keyOv[k.id];
  if(ov&&ov.txt){const t=ov.txt;return [...t].length<=3?{t:"art",m:t}:{t:"mod",m:t}}
  const L=legendFor(k.id,st.lang,st.std==="iso"),kn=st.kana!=="off"&&KANA[k.id];
  if(!L||!kn)return L;
  if(st.kana==="mono")return{t:"kana",m:kn};       // kit Hiragana: solo el kana, grande
  return Object.assign({},L,{k:kn});                 // kit Gaijin: letra latina + kana pequeño
}
function drawLegend(p,k,ix,iy,iw,ih,c){
  const L=keyLegend(k);if(!L)return;
  const ctr=st.legendPos==="center",top=st.legendPos==="top",pad=4,cx=ix+iw/2,cy=iy+ih/2;
  const alt=s=>{if(!s)return;if(L.k)txt(p,ix+iw-pad,iy+11,s,7.5,c,"end").setAttribute("opacity",".72");else txt(p,ix+iw-pad,iy+ih-pad,s,8.5,c,"end").setAttribute("opacity",".72")};
  const kc=st.kanaCol||c;
  if(L.t==="kana"){txt(p,cx,cy+6.5,L.m,17,kc,"middle",500).setAttribute("font-family",KFONT);return}
  if(L.k){const t=top?txt(p,ix+pad,iy+ih-pad,L.k,10,kc,"start",500):txt(p,ix+iw-pad,iy+ih-pad+.5,L.k,10.5,kc,"end",500);t.setAttribute("font-family",KFONT);t.setAttribute("opacity",".92")}
  if(top&&(L.t==="letter"||L.t==="sym"||L.t==="mod")){ // arriba y centradas (típico de teclados gaming con LED norte)
    if(L.t==="letter")txt(p,cx,iy+14,L.b,13,c,"middle",600);
    else if(L.t==="sym"){if(L.s){txt(p,cx,iy+11,L.s,10,c,"middle");txt(p,cx,iy+22,L.b,10,c,"middle")}else txt(p,cx,iy+14,L.b,12,c,"middle")}
    else{let fs=8.5;const maxW=iw-pad*2,wd=L.m.length*fs*.58;if(wd>maxW)fs=Math.max(6,fs*maxW/wd);txt(p,cx,iy+11,L.m,fs,c,"middle")}
    alt(L.a);return}
  if(L.t==="arrow"){txt(p,cx,cy+5,L.m,14,c,"middle",600);return}
  if(L.t==="art"){txt(p,cx,cy+7,L.m,Math.min(20,ih*.62),c,"middle",700);return}
  if(L.t==="letter"){
    if(ctr)txt(p,cx,cy+5,L.b,14,c,"middle",600);else txt(p,ix+pad,iy+14,L.b,13,c,"start",600);
    alt(L.a);return}
  if(L.t==="sym"){
    if(ctr){if(L.s){txt(p,cx,cy-1,L.s,11,c,"middle");txt(p,cx,cy+12,L.b,11,c,"middle")}else txt(p,cx,cy+5,L.b,13,c,"middle")}
    else{if(L.s)txt(p,ix+pad,iy+12,L.s,11,c);txt(p,ix+pad,L.s?iy+ih-pad:iy+14,L.b,L.s?11:13,c)}
    alt(L.a);return}
  // modificador
  let fs=9;const maxW=iw-pad*2,words=L.m.split(" ");let lines=[L.m];
  const wid=(s,f)=>s.length*f*.58;
  if(wid(L.m,fs)>maxW&&words.length>1)lines=[words[0],words.slice(1).join(" ")];
  const longest=Math.max(...lines.map(s=>wid(s,fs)));if(longest>maxW)fs=Math.max(6.5,fs*maxW/longest);
  lines.forEach((s,i)=>{if(ctr)txt(p,cx,cy+fs*.35+(i-(lines.length-1)/2)*(fs+2),s,fs,c,"middle");else txt(p,ix+pad,iy+11+i*(fs+2),s,fs,c)});
}
function drawSwitch(p,k,x,y,U){
  const s=st.sw;let cx=x+k.w*U/2,cy=y+k.h*U/2;
  if(k.iso){cx=x+.875*U;cy=y+U}
  const co=.735*U;el("rect",{x:cx-co/2,y:cy-co/2,width:co,height:co,rx:1.2,fill:"#26282c"},p); // hueco de la placa
  if(!k.iso&&(k.w>=2||k.h>=2)){ // stabs con su alambre
    const off=(k.w>=6?2.62:.62)*U,v=k.h>=2;
    for(const sg of[-1,1]){const sx=v?cx:cx+sg*off,sy=v?cy+sg*off:cy;
      el("rect",{x:sx-(v?10:6.5),y:sy-(v?6.5:10),width:v?20:13,height:v?13:20,rx:1.5,fill:"#26282c"},p);
      el("rect",{x:sx-(v?8:5),y:sy-(v?5:8),width:v?16:10,height:v?10:16,rx:2,fill:"#1d1d21",stroke:"#3a3a40","stroke-width":.8},p);
      el("rect",{x:sx-3,y:sy-3,width:6,height:6,rx:1,fill:"#e9e9ec"},p);el("path",{d:`M${sx-2.2} ${sy}H${sx+2.2}M${sx} ${sy-2.2}V${sy+2.2}`,stroke:"#9aa0a8","stroke-width":.9},p);
      if(st.stab==="screw"){const tx=v?sx+12:sx,ty=v?sy:sy-13;el("circle",{cx:tx,cy:ty,r:2.6,fill:"#c9ccd2",stroke:"#55585e","stroke-width":.6},p);el("line",{x1:tx-1.6,y1:ty,x2:tx+1.6,y2:ty,stroke:"#55585e","stroke-width":.7},p)}
      else if(st.stab==="plate"){el("rect",{x:sx-(v?9:5.5),y:sy-(v?5.5:9),width:v?18:11,height:v?11:18,rx:2,fill:"none",stroke:"#c9ccd2","stroke-width":.8,"stroke-dasharray":"2 1.5"},p)}}
    const wpath=v?`M${cx+2} ${cy-off}Q${cx+11} ${cy-off} ${cx+11} ${cy-off+6}V${cy+off-6}Q${cx+11} ${cy+off} ${cx+2} ${cy+off}`:`M${cx-off} ${cy+2}Q${cx-off} ${cy+11} ${cx-off+6} ${cy+11}H${cx+off-6}Q${cx+off} ${cy+11} ${cx+off} ${cy+2}`;
    el("path",{d:wpath,fill:"none",stroke:"#55585e","stroke-width":2.4,"stroke-linecap":"round"},p);el("path",{d:wpath,fill:"none",stroke:"#dfe2e6","stroke-width":1.3,"stroke-linecap":"round"},p);
  }
  const hc=HOUSING[s.housing]||"#1d1d1f",clear=hc==="clear";
  const fill=clear?"rgba(222,230,238,0.62)":hc,edge=clear?"rgba(255,255,255,0.9)":shade(hc,-.4);
  const hs=.8*U,c=4.5,h2=hs/2;
  // carcasa superior con esquinas achaflanadas y pestañas laterales
  el("polygon",{points:[[-h2+c,-h2],[h2-c,-h2],[h2,-h2+c],[h2,h2-c],[h2-c,h2],[-h2+c,h2],[-h2,h2-c],[-h2,-h2+c]].map(([a,b])=>(cx+a)+","+(cy+b)).join(" "),fill,stroke:edge,"stroke-width":1},p);
  for(const sg of[-1,1])el("rect",{x:cx+sg*h2-(sg>0?2.2:0),y:cy-6,width:2.2,height:12,fill:shade(clear?"#c8d0d8":hc,-.35)},p);
  const ts=.6*U;
  el("rect",{x:cx-ts/2,y:cy-ts/2,width:ts,height:ts,rx:5,fill:clear?"rgba(255,255,255,0.32)":shade(hc,.1),stroke:clear?"rgba(255,255,255,0.7)":shade(hc,-.15),"stroke-width":.8},p);
  el("rect",{x:cx-6,y:cy-ts/2+2.5,width:12,height:5,rx:1.2,fill:"rgba(0,0,0,0.42)"},p); // ventana LED
  if(clear)el("circle",{cx,cy,r:9.5,fill:"none",stroke:"#c9ccd2","stroke-width":1.2,"stroke-dasharray":"2.2 1.2",opacity:.85},p); // muelle a la vista
  // stem: columna + cruz
  const st0=shade(s.stem,lum(s.stem)<.2?.22:-.18);
  el("rect",{x:cx-8,y:cy-7,width:16,height:14,rx:2,fill:st0},p);
  el("rect",{x:cx-1.9,y:cy-6,width:3.8,height:12,rx:.6,fill:s.stem},p);
  el("rect",{x:cx-6,y:cy-1.9,width:12,height:3.8,rx:.6,fill:s.stem},p);
}
/* pantallita y rueda */
const SCREEN={img:store.get("keeblab-screenimg",null),el:null};
function hasScreen(){const m=scrMode();return st.size==="75s"||st.size==="98s"||((st.size==="tkl"||st.size==="tklk")&&m==="fr")}
function hasKnob(){return /k$/.test(st.size)}
function screenImgEl(){if(!SCREEN.img)return null;if(!SCREEN.el){SCREEN.el=new Image();SCREEN.el.onload=()=>{render(true);if(K3.screenTex){drawScreen(K3.screenTex.cv);K3.screenTex.tx.needsUpdate=true;K3.dirty=true}};SCREEN.el.src=SCREEN.img}return SCREEN.el.complete&&SCREEN.el.naturalWidth?SCREEN.el:null}
function drawScreen(cv){
  const c=cv.getContext("2d"),w=cv.width,h=cv.height,A=st.theme.accent;
  c.clearRect(0,0,w,h);
  if(st.screen==="off"){c.fillStyle="#050507";c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"rgba(255,255,255,0.10)");g.addColorStop(.45,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,w,h);return}
  const im=st.screen==="img"?screenImgEl():null;
  if(im){const m=Math.max(w/im.width,h/im.height);c.drawImage(im,(w-im.width*m)/2,(h-im.height*m)/2,im.width*m,im.height*m);return}
  const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,shade(A,-.55));bg.addColorStop(1,"#07060c");c.fillStyle=bg;c.fillRect(0,0,w,h);
  c.fillStyle=A;c.globalAlpha=.35;for(let i=0;i<14;i++){const bh=(.15+.6*Math.abs(Math.sin(i*1.7+w)))*h*.28;c.fillRect(w*.06+i*(w*.88/14),h*.94-bh,w*.88/14*.6,bh)}c.globalAlpha=1;
  const light=lum(A)>.6?A:shade(A,.45);
  if(st.screen==="name"||(st.screen==="img"&&!im)){
    const t=st.screen==="img"?"Sube una imagen":(st.name||"KeebLab");let fs=h*.34;c.font=`700 ${fs}px ${FONT}`;const tw=c.measureText(t).width;if(tw>w*.88){fs*=w*.88/tw;c.font=`700 ${fs}px ${FONT}`}
    c.textAlign="center";c.fillStyle=light;c.shadowColor=A;c.shadowBlur=h*.12;c.fillText(t,w/2,h*.56);c.shadowBlur=0;return}
  const d=new Date(),hh=String(d.getHours()).padStart(2,"0"),mm=String(d.getMinutes()).padStart(2,"0");
  c.textAlign="center";c.fillStyle="#ffffff";c.font=`700 ${h*.42}px ${FONT}`;c.shadowColor=A;c.shadowBlur=h*.1;c.fillText(`${hh}:${mm}`,w/2,h*.6);c.shadowBlur=0;
  c.font=`600 ${h*.13}px ${FONT}`;c.fillStyle=light;c.textAlign="left";c.fillText(d.toLocaleDateString(I18N.loc,{weekday:"short",day:"numeric",month:"short"}),w*.06,h*.2);
  const bx=w*.94-h*.3,by=h*.09,bw=h*.26,bh2=h*.13;c.strokeStyle="#ffffff";c.lineWidth=Math.max(1,h*.018);c.strokeRect(bx,by,bw,bh2);c.fillStyle="#7dff9a";c.fillRect(bx+2,by+2,(bw-4)*.8,bh2-4);c.fillStyle="#ffffff";c.fillRect(bx+bw,by+bh2*.3,h*.025,bh2*.4);
}
function screenDataURL(wu,hu){const cv=document.createElement("canvas");cv.width=Math.round(wu*90);cv.height=Math.round(hu*90);drawScreen(cv);return cv.toDataURL("image/png")}
function drawDevice(p,k,x,y,U){
  if(k.id==="screen"){
    el("rect",{x:x-1,y:y-1,width:k.w*U+2,height:k.h*U+2,rx:3,fill:st.caseColor},p);
    const w=k.w*U,h=k.h*U,bx=x+2,by=y+3,bw=w-4,bh=h-6;
    el("rect",{x:bx,y:by,width:bw,height:bh,rx:6,fill:"#0c0c0f",stroke:shade(st.caseColor,-.35),"stroke-width":1.2},p);
    const iw=bw-8,ih=bh-8,im=el("image",{x:bx+4,y:by+4,width:iw,height:ih,preserveAspectRatio:"none"},p);im.setAttribute("href",screenDataURL(iw/U,ih/U));
    el("rect",{x:bx+4,y:by+4,width:iw,height:ih,rx:2,fill:"url(#capGloss)",opacity:.6},p);
    return}
  // rueda: la carcasa tapa el hueco y la rueda es lisa, mecanizada
  el("rect",{x:x-1,y:y-1,width:k.w*U+2,height:k.h*U+2,rx:3,fill:st.caseColor},p);
  const cx=x+k.w*U/2,cy=y+k.h*U/2,r=U*.4;
  el("circle",{cx,cy:cy+2.5,r:r+1.5,fill:"#000",opacity:.35},p);
  el("circle",{cx,cy,r:r+1,fill:"#0c0c0e"},p);
  el("circle",{cx,cy,r,fill:"url(#knobG)",stroke:"rgba(255,255,255,.35)","stroke-width":1},p);
  el("circle",{cx,cy,r:r*.82,fill:"none",stroke:"rgba(0,0,0,.25)","stroke-width":1},p);
  el("rect",{x:cx-1.2,y:cy-r*.75,width:2.4,height:r*.32,rx:1.2,fill:"#2a2b2f"},p);
}
function renderKeyboard(){
  const svg=$("#kb");while(svg.firstChild)svg.removeChild(svg.firstChild);
  const U=54,{keys,W,H}=buildLayout(st.size,st.std==="iso");KB_WH=[W,H];
  const fl=st.floating,pad=U*(fl?.22:.5),padB=U*(fl?.26:.62),padT=Math.max(st.media?U*(fl?1.05:1.2):pad,U*bodyBand()),cw=W*U+pad*2,ch=H*U+padT+padB,sh=26;
  const wrH=st.wrist?U*1.75:0,wrG=U*.3,chT=ch+(st.wrist?wrG+wrH:0),tvTop=st.size==="98s"&&scrMode()==="top"?U*1.5:0;
  svg.setAttribute("viewBox",`-10 ${-6-tvTop} ${cw+20} ${chT+sh+6+tvTop}`);
  const defs=el("defs",{},svg);
  lg(defs,"capGloss",[[0,"#ffffff",.16],[.55,"#ffffff",0],[1,"#000000",.07]]);lg(defs,"mirrorG",[[0,"#f6f7f9",1],[.45,"#9ea3ab",1],[1,"#e6e8ec",1]]);
  lg(defs,"artShine",[[0,"#ffffff",.5],[.4,"#ffffff",.08],[.7,"#000000",0],[1,"#000000",.22]]);
  {const g=el("linearGradient",{id:"dishCyl",x1:0,y1:0,x2:1,y2:0},defs);[[0,"#ffffff",.13],[.5,"#000000",.09],[1,"#ffffff",.13]].forEach(([o,c,a])=>el("stop",{offset:o,"stop-color":c,"stop-opacity":a},g));
   const r=el("radialGradient",{id:"dishSph",cx:.5,cy:.48,r:.6},defs);[[0,"#000000",.12],[.6,"#000000",.03],[1,"#ffffff",.14]].forEach(([o,c,a])=>el("stop",{offset:o,"stop-color":c,"stop-opacity":a},r));}
  {const kg=el("radialGradient",{id:"knobG",cx:.38,cy:.32,r:.85},defs);const mc=lum(st.caseColor)<.18?"#b9bcc2":shade(st.caseColor,.12);[[0,shade(mc,.6)],[.35,shade(mc,.2)],[.7,mc],[1,shade(mc,-.4)]].forEach(([o,c])=>el("stop",{offset:o,"stop-color":c},kg));}
  lg(defs,"caseGloss",[[0,"#ffffff",.25],[.1,"#ffffff",.06],[.8,"#000000",0],[1,"#000000",.28]]);
  const fb=el("filter",{id:"kbBlur",x:"-10%",y:"-80%",width:"120%",height:"260%"},defs);el("feGaussianBlur",{stdDeviation:9},fb);
  const fg=el("filter",{id:"ledGlow",x:"-50%",y:"-50%",width:"200%",height:"200%"},defs);el("feGaussianBlur",{stdDeviation:2.5},fg);
  const M=MATERIALS[st.material],cc=st.caseColor;
  {const pc=patCanvas(W,H,64);if(pc){const pt=el("pattern",{id:"kbPat",patternUnits:"userSpaceOnUse",x:pad,y:padT,width:W*U,height:H*U},defs);const im=el("image",{x:0,y:0,width:W*U,height:H*U,preserveAspectRatio:"none"},pt);im.setAttribute("href",pc._url||(pc._url=pc.toDataURL()))}}
  if(M.wood){
    const pt=el("pattern",{id:"wood",width:160,height:26,patternUnits:"userSpaceOnUse"},defs);
    el("path",{d:"M0 6 C40 2 80 10 160 5 M0 15 C50 19 100 11 160 16 M0 23 C60 20 110 26 160 22",fill:"none",stroke:shade(cc,-.35),"stroke-width":1.4,opacity:.55},pt);
  }
  el("ellipse",{cx:cw/2,cy:chT+6,rx:cw*.47,ry:11,fill:"#000",opacity:.5,filter:"url(#kbBlur)"},svg);
  if(st.wrist){const wc=wristColor(),wy=ch+wrG;
    el("rect",{x:U*.25,y:wy+3,width:cw-U*.5,height:wrH,rx:22,fill:"#000",opacity:.35},svg);
    el("rect",{x:U*.25,y:wy,width:cw-U*.5,height:wrH,rx:22,fill:wc,stroke:shade(wc,-.35),"stroke-width":1.2},svg);
    el("rect",{x:U*.25,y:wy,width:cw-U*.5,height:wrH,rx:22,fill:"url(#caseGloss)",opacity:.45},svg);
    el("rect",{x:U*.25+8,y:wy+8,width:cw-U*.5-16,height:wrH-16,rx:16,fill:"none",stroke:shade(wc,lum(wc)>.5?-.12:.12),"stroke-width":1.2,"stroke-dasharray":"3 3"},svg)}
  const cg=el("g",{},svg);
  el("rect",{x:0,y:0,width:cw,height:ch,rx:16,fill:cc,"fill-opacity":M.translucent?(st.material==="acr"?.35:.6):1,stroke:shade(cc,-.32),"stroke-width":1.5},cg);
  if(M.wood)el("rect",{x:0,y:0,width:cw,height:ch,rx:16,fill:"url(#wood)"},cg);
  el("rect",{x:0,y:0,width:cw,height:ch,rx:16,fill:"url(#caseGloss)",opacity:Math.min(1,M.gloss)},cg);
  if(st.material==="brass")el("rect",{x:6,y:4,width:cw-12,height:3,rx:1.5,fill:"#fff",opacity:.35},cg);
  el("rect",{x:2.5,y:2.5,width:cw-5,height:ch-5,rx:14,fill:"none",stroke:"#ffffff","stroke-opacity":["alu","brass"].includes(st.material)?.22:.1,"stroke-width":1.2},cg);
  if(!fl)el("rect",{x:pad-7,y:padT-7,width:W*U+14,height:H*U+14,rx:8,fill:"none",stroke:shade(cc,-.6),"stroke-width":2,opacity:.8},cg);
  const kw={x:pad-5,y:padT-5,width:W*U+10,height:H*U+10,rx:6};
  if(st.view==="switches")el("rect",Object.assign({fill:"#5f656d"},kw),cg);
  else if(M.translucent)el("rect",Object.assign({fill:"#b4b9c0"},kw),cg);
  else el("rect",Object.assign({fill:shade(cc,fl?-.18:-.45)},kw),cg);
  if(st.rgb&&st.view!=="switches"){const url=M.translucent?rgbCanvas(128,32).toDataURL():"";
    const gg=el("g",{opacity:M.translucent?.85:.75,filter:"url(#ledGlow)"},cg); // halo de cada LED bajo su tecla
    for(const k of keys){if(k.dev)continue;const col=rgbAt((k.x+(k.w||1)/2)/W,(k.y+(k.h||1)/2)/H),r=k.iso?[[k.x,k.y,1.5,1],[k.x+.25,k.y+1,1.25,1]]:[[k.x,k.y,k.w,k.h]];
      for(const [x,y,w,h] of r)el("rect",{x:pad+x*U+1,y:padT+y*U+1,width:w*U-2,height:h*U-2,rx:5,fill:col},gg)}
    if(M.translucent){const cp=el("clipPath",{id:"ringClip"},defs);el("path",{d:`M3 3H${cw-3}V${ch-3}H3Z M8 8V${ch-8}H${cw-8}V8Z`,"clip-rule":"evenodd"},cp);
      const im2=el("image",{x:0,y:0,width:cw,height:ch,preserveAspectRatio:"none",opacity:.6,"clip-path":"url(#ringClip)"},cg);im2.setAttribute("href",url)}}
  if(st.sideLight){for(const sg of[0,1]){const col=st.rgb?rgbAt(sg,.5):"#d9dce2",x=sg?cw-4.5:-.5;
    if(st.rgb)el("rect",{x:x-2,y:ch*.18,width:7,height:ch*.64,rx:3,fill:col,opacity:.8,filter:"url(#ledGlow)"},cg);
    el("rect",{x,y:ch*.2,width:5,height:ch*.6,rx:2.5,fill:col,opacity:st.rgb?.95:.5},cg)}}
  if(st.media)drawMedia(cg,cw,pad,padT,U);
  draw2DLook(cg,keys,cw,ch,pad,padT,padB,U);
  if(st.size==="98s"&&scrMode()==="top"){const tw=U*2.7,th=U*1.5;el("rect",{x:pad,y:-th+8,width:tw,height:th,rx:8,fill:"#5a3d2b",stroke:"#2b1d14"},cg);
    const im=el("image",{x:pad+8,y:-th+16,width:tw-16,height:th-16,preserveAspectRatio:"none"},cg);im.setAttribute("href",screenDataURL(2.4,1.1))}
  const kg=el("g",{},svg);
  for(const k of keys){const x=pad+k.x*U,y=padT+k.y*U;if(k.dev)drawDevice(kg,k,x,y,U);else st.view==="switches"?drawSwitch(kg,k,x,y,U):drawKey(kg,k,x,y,U)}
  return keyCount(keys);
}
/* hueco sobre el numérico en los 100%: ahí los teclados reales llevan los LEDs de Bloq Num / Mayús / Despl (y a veces el logo) */
function numGap(keys){const nl=keys.find(k=>k.id==="numlk"),km=keys.find(k=>k.id==="kpminus");if(!nl||!km)return null;
  if(keys.some(k=>k.y<nl.y-.01&&k.x+k.w>nl.x+.01))return null;const top=Math.min(...keys.filter(k=>!k.dev).map(k=>k.y));if(nl.y-top<.99)return null;
  return{x:nl.x,y:top,w:km.x+km.w-nl.x,h:1}}
const GAP_ICONS=["1","A","⇣"];
function draw2DLook(p,keys,cw,ch,pad,padT,padB,U){const L=st.look,gap=numGap(keys);draw2DBody(p,keys,cw,ch,pad,padT,U);
  if(gap){const x=pad+gap.x*U+U*.08,y=padT+gap.y*U+U*.1,w=gap.w*U-U*.16,h=U*.8;
    el("rect",{x,y,width:w,height:h,rx:U*.12,fill:"#0c0d10","fill-opacity":.82,stroke:"#fff","stroke-opacity":.08},p);
    const cx0=x+w-U*1.55;for(let i=0;i<3;i++){const cx=cx0+i*U*.6,on=i===0;
      el("circle",{cx,cy:y+h*.38,r:U*.07,fill:on?"#eafff2":"#2c2f35",stroke:on?"#9dffc4":"none","stroke-opacity":.6},p);
      const t=el("text",{x:cx,y:y+h*.78,"text-anchor":"middle","font-size":U*.2,fill:"#aeb3bb","font-family":"system-ui,sans-serif"},p);t.textContent=GAP_ICONS[i]}
    if(L.bt&&L.b==="none"){const t=el("text",{x:x+U*.3,y:y+h*.6,"font-size":U*.26,"font-weight":700,fill:"#d6d9de","letter-spacing":U*.03,"font-family":"system-ui,sans-serif"},p);t.textContent=L.bt.slice(0,12)}}
  if(L.ind!=="none"&&!(gap&&L.ind==="tr")){let x,y;if(L.ind==="tr"){x=cw-pad-U*1.1;y=padT/2}else if(L.ind==="esc"){x=pad+U*.15;y=padT/2}else{const up=keys.find(k=>k.id==="up");if(!up)return;x=pad+(up.x+.2)*U;y=padT+(up.y-.5)*U}
    for(let i=0;i<3;i++)el("circle",{cx:x+i*U*.26,cy:y,r:2.4,fill:i===1?"#f2fff6":"#2a2c30",stroke:"#000","stroke-opacity":.3},p)}
  if(!["tr","tc","tl","br","arrows"].includes(L.b))return;
  let w=U*1.05,h,x,y;
  if(L.b==="br"){h=Math.min(U*.32,padB-8);x=cw-pad-w-U*.15;y=ch-padB/2-h/2}
  else if(L.b==="arrows"){const up=keys.find(k=>k.id==="up");if(!up)return;w=U*1.6;h=U*.38;x=pad+(up.x+.5)*U-w/2;y=padT+(up.y-.55)*U-h/2}
  else{h=Math.min(U*.32,padT-8);x=L.b==="tr"?cw-pad-w-U*.15:L.b==="tl"?pad+U*.15:cw/2-w/2;y=padT/2-h/2}
  if(h<4)return;
  const base={silver:"#d7d9de",gold:"#d6b25a",black:"#1b1c1f",light:"#f4f4f6"}[L.bs];
  if(base){el("rect",{x,y,width:w,height:h,rx:2.5,fill:base,stroke:shade(base,-.35),"stroke-width":.8},p);el("rect",{x,y,width:w,height:h/2,rx:2.5,fill:"#fff",opacity:.25},p)}
  if(L.bt){const t=txt(p,x+w/2,y+h/2+h*.2,L.bt,Math.min(h*.6,w/L.bt.length*1.5),L.bs==="black"?"#c9ccd2":L.bs==="printed"?(lum(st.caseColor)>.55?"#2a2b2f":"#d9dce2"):shade(base,-.55),"middle",700)}}
function wristColor(){return lum(st.caseColor)>.55?"#e6e4df":"#1e1f22"}
function drawMedia(p,cw,pad,padT,U){ // botones multimedia + rueda de volumen arriba a la derecha
  const cy=padT/2-U*.06,rx=cw-pad-U*.55,dark=lum(st.caseColor)>.55?"#2a2b2f":"#0e0e10";
  for(let i=0;i<4;i++){const bx=rx-U*.95-i*U*.62;el("rect",{x:bx-U*.22,y:cy-U*.13,width:U*.44,height:U*.26,rx:4,fill:dark,stroke:shade(st.caseColor,-.35),"stroke-width":1},p);
    el("rect",{x:bx-U*.08,y:cy-1.2,width:U*.16,height:2.4,rx:1.2,fill:"#9a9ca2"},p)}
  el("rect",{x:rx-U*.32,y:cy-U*.24,width:U*.64,height:U*.48,rx:5,fill:"#000",opacity:.45},p);
  el("rect",{x:rx-U*.3,y:cy-U*.21,width:U*.6,height:U*.42,rx:4,fill:"#7d8188"},p);
  for(let i=0;i<9;i++){const yy=cy-U*.19+i*U*.38/8;el("line",{x1:rx-U*.28,y1:yy,x2:rx+U*.28,y2:yy,stroke:i%2?"#4a4d53":"#b4b8bf","stroke-width":1.3},p)}
  el("rect",{x:rx-U*.3,y:cy-U*.21,width:U*.6,height:U*.42,rx:4,fill:"url(#capGloss)"},p);
}

/* ============ ficha técnica ============ */
function colorName(h){const f=CASE_COLORS.find(c=>c[1].toLowerCase()===h.toLowerCase());if(f)return f[0];
  const rgb=x=>[0,2,4].map(i=>parseInt(hex6(x).slice(i,i+2),16)),[r,g,bl]=rgb(h);let best=null,bd=1e9;
  for(const [n,c] of CASE_COLORS){const [r2,g2,b2]=rgb(c),d=Math.hypot(r-r2,g-g2,bl-b2);if(d<bd){bd=d;best=n}}
  return bd<45?best:h.toUpperCase()}
function langName(){return st.lang==="es"?"Español":(st.std==="iso"?"Inglés (UK)":"Inglés (US)")}
const gf=f=>f?`${f} gf`:"fuerza n/d";
const nES=x=>String(x).replace(".",I18N.dec);
function swLine(s){return `${TYPES[s.type]} · ${s.force?`act. ${nES(s.force)} gf`:s.bottom?"":"fuerza n/d"}${s.bottom?`${s.force?" · ":""}fondo ${nES(s.bottom)} gf`:""}${s.note?` · ${I18N.T(s.note)}`:""} · ${nES(s.travel)} mm${s.pre?` (pre ${nES(s.pre)} mm)`:s.type==="HE"?" · actuación ajustable":""}`}
function customCount(){const ids=new Set(buildLayout(st.size,st.std==="iso").keys.map(k=>k.id));return Object.keys(st.keyOv).filter(id=>ids.has(id)).length}
function specItems(n){
  const s=st.sw;
  return[
    ["Layout",`${SIZES[st.size].l} · ${n} teclas`,null],
    ...(hasKnob()?[["Rueda","Rueda metálica de volumen",null]]:[]),
    ...(hasScreen()?[["Pantalla",{clock:"Reloj",name:"Nombre del build",img:"Imagen propia",off:"Apagada"}[st.screen]+(buildLayout(st.size,st.std==="iso").keys.some(k=>k.id==="knob")?" · rueda de volumen":"")+(scrMode()==="top"?" · tele aparte":""),null]]:[]),
    ["Formato",`${st.std.toUpperCase()} · ${langName()}`,null],
    ["Carcasa",`${MATERIALS[st.material].n} · ${colorName(st.caseColor)}${st.floating?" · teclas flotantes":""}${st.rgb?" · RGB "+{wave:"arcoíris",rows:"por filas",solid:"color fijo"}[st.rgbMode]:""}`,st.caseColor],
    ...(st.media||st.wrist||st.sideLight?[["Extras",[st.media&&"Multimedia + rueda",st.sideLight&&"Luces laterales",st.wrist&&"Reposamuñecas"].filter(Boolean).join(" · "),null]]:[]),
    ...(st.kit?[["Kit",(()=>{const k=kitByName(st.kit);return k?`${st.kit} · ${k.mount||"barebone"}`:st.kit})(),null]]:[]),
    ["Switches",`${s.brand} ${s.name}`,s.stem],
    ["Stabs",`${STABS[st.stab].c}${stabProd()?" · "+stabProd().n:""} · ${stabLine()}`,null],
    (()=>{const p=priceInfo(),kc=st.kcPrice,gp=gmkInfo(st.themeName);return[kc||st.retail?"Precio aprox.":"Precio aprox. (sin keycaps)",`≈ ${fmtE(p.total+kc)} · ${p.txt}${kc?` + keycaps ~${fmtE(kc)}${gp&&kc!==gp.c?` (con el clon de AliExpress: ≈ ${fmtE(p.total+gp.c)})`:""}`:""}`,null]})(),
    ["Sensación",swLine(s),null],
    ["Keycaps",`${st.themeName}${gmkInfo(st.themeName)?" · "+gmkLabel(st.themeName):""} · ${{PBT:"PBT",ABS:"ABS",PUD:"pudding",JEL:"gelatina translúcida"}[st.capMat]}${st.legStyle==="shine"?" retroiluminadas":""}${st.grad.on?" · degradado":""}${st.pat.id!=="none"?" · "+PATTERNS[st.pat.id].toLowerCase():""}${st.kcPrice?` · ~${fmtE(st.kcPrice)}${packKind(st.themeName)==="ali"?" en AliExpress":""}`:""} · perfil ${PROFILES[st.profile].n}${st.legendPos==="front"?" · leyendas frontales":""}${customCount()?` · ${customCount()} custom`:""}`,st.theme.alpha]
  ];
}
function renderSpec(n){
  const box=$("#spec");box.textContent="";
  const h=document.createElement("h3");h.textContent=st.name||"Mi teclado";box.appendChild(h);
  const g=document.createElement("div");g.className="grid";box.appendChild(g);
  for(const [k,v,c] of specItems(n)){
    const it=document.createElement("div");it.className="it";
    const sm=document.createElement("small");sm.textContent=k;it.appendChild(sm);
    const sp=document.createElement("span");
    if(c){const d=document.createElement("i");d.className="dot";d.style.background=c;sp.appendChild(d)}
    sp.appendChild(document.createTextNode(v));it.appendChild(sp);g.appendChild(it);
  }
  renderBuy(box);
}
/* ============ dónde comprar (búsquedas en Amazon.es y AliExpress, sin afiliados) ============ */
const BUY={amz:q=>"https://www.amazon.es/s?k="+encodeURIComponent(q),ali:q=>"https://es.aliexpress.com/w/wholesale-"+encodeURIComponent(q.trim().replace(/\s+/g,"-"))+".html"};
const cleanQ=n=>String(n).replace(/\([^)]*\)/g," ").replace(/[·|]/g," ").replace(/\s+/g," ").trim();
function packKind(name){const n=String(name||"");if(GMK.some(p=>p[0]===n||"GMK "+p[0]===n))return"gmk";if(ALI.some(p=>p[0]===n))return"ali";return""}
function buyItems(){
  const out=[],s=st.sw;
  if(st.retail)out.push(["Teclado",st.name,cleanQ(st.name)+" teclado mecánico"]);
  else if(st.kit){const k=kitByName(st.kit);out.push([k&&k.caseOnly?"Carcasa":"Kit",st.kit,cleanQ(st.kit.replace(/\(solo carcasa\)/,""))+(k&&k.caseOnly?" case":" barebone")]);if(k&&k.caseOnly)k.parts.slice(1).forEach(([n])=>out.push([/PCB/.test(n)?"PCB":"Placa",n,cleanQ(n)+" "+(SIZES[k.size]?SIZES[k.size].c:"")]))}
  const swStock=originalSwitch()||s.stock||/de serie/i.test(s.name);
  if(!swStock)out.push(["Switches",`${s.brand} ${s.name}`,cleanQ(`${s.brand} ${s.name}`)+" switches"]);
  if(!st.retail||st.kcPrice||packKind(st.themeName)){const k=packKind(st.themeName);
    if(k==="gmk"&&st.kcPrice===gmkInfo(st.themeName)?.c)out.push(["Keycaps",st.themeName+" · PBT",cleanQ(st.themeName)+" PBT clone keycaps"]);
    else if(k==="gmk")out.push(["Keycaps",st.themeName,(/^GMK /.test(st.themeName)?"":"GMK ")+cleanQ(st.themeName)+" keycaps"]);
    else if(k==="ali")out.push(["Keycaps",cleanQ(st.themeName),cleanQ(st.themeName)+" keycaps"]);
    else out.push(["Keycaps","Parecidas a tu diseño",`keycaps ${st.capMat==="PUD"?"pudding":st.capMat==="JEL"?"jelly translucent":"PBT"} ${PROFILES[st.profile].n} ${st.std==="iso"?"ISO":"ANSI"}`]);
  }
  const sp=stabProd();if(sp)out.push(["Stabs",sp.n,cleanQ(sp.n)+" stabilizers"]);else if(!st.kit&&!st.retail)out.push(["Stabs",STABS[st.stab].c,`stabilizers ${st.stab==="screw"?"screw-in PCB":"plate mounted"} keyboard`])
  return out}
function buyLinks(q,cls){const w=document.createElement("span");w.className="buyl"+(cls?" "+cls:"");
  for(const [k,lbl] of [["amz","Amazon"],["ali","AliExpress"]]){const a=document.createElement("a");a.href=BUY[k](q);a.target="_blank";a.rel="noopener noreferrer nofollow";a.className="buyb "+k;a.textContent=lbl;a.title=`Buscar «${q}» en ${lbl}`;w.appendChild(a)}
  return w}
function renderBuy(box){const items=buyItems();if(!items.length)return;
  const d=document.createElement("details");d.className="buy";d.open=!!renderBuy.open;d.addEventListener("toggle",()=>{renderBuy.open=d.open});
  const sm=document.createElement("summary");sm.innerHTML="<b>Dónde comprar</b><small>búsquedas en Amazon.es y AliExpress · sin afiliados</small>";d.appendChild(sm);
  const ul=document.createElement("div");ul.className="buyrows";
  for(const [k,n,q] of items){const r=document.createElement("div");r.className="buyr";const t=document.createElement("small");t.textContent=k;const nm=document.createElement("span");nm.textContent=n;r.append(t,nm,buyLinks(q));ul.appendChild(r)}
  d.appendChild(ul);const h=document.createElement("p");h.className="hint";h.textContent="Abren una búsqueda, no una ficha concreta: compara vendedor, número de unidades y si es la versión correcta (ISO/ANSI, 3 o 5 pines) antes de comprar.";d.appendChild(h);box.appendChild(d)}

/* ============ personalizador de colores ============ */
const hexToRgb=h=>{const c=hex6(h);return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const rgbToHex=a=>"#"+a.map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,"0")).join("");
function toHsl(h){let [r,g,b]=hexToRgb(h).map(x=>x/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let hh=0,ss=0;
  if(mx!==mn){const d=mx-mn;ss=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60}return[hh,ss,l]}
function hsl(h,sat,l){h=((h%360)+360)%360;sat=Math.max(0,Math.min(1,sat));l=Math.max(0,Math.min(1,l));const k=n=>(n+h/30)%12,a=sat*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return rgbToHex([f(0),f(8),f(4)].map(x=>x*255))}
const relLum=h=>{const [r,g,b]=hexToRgb(h).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const x=relLum(a),y=relLum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* leyenda legible que conserva el tono: oscurece o aclara el color actual hasta llegar a 4,5:1 */
function fixLeg(bg,leg){if(contrast(bg,leg)>=4.5)return leg;const [h,sa]=toHsl(leg),dark=relLum(bg)>.18;
  for(let i=1;i<=20;i++){const l=dark?Math.max(0,toHsl(leg)[2]-i*.05):Math.min(1,toHsl(leg)[2]+i*.05),c=hsl(h,Math.min(sa,.7),l);if(contrast(bg,c)>=4.5)return c}
  return dark?"#141414":"#f7f7f7"}
function legFor(bg,hue,acc){const dk=hsl(hue,.3,.14),lt=hsl(hue,.18,.96);if(acc&&contrast(bg,acc)>=4.5)return acc;return contrast(bg,dk)>=contrast(bg,lt)?dk:lt}
const CP_SCHEMES={
  mono:(h,s,l)=>({alpha:hsl(h,s*.35,.9),mod:hsl(h,s*.55,.66),accent:hsl(h,Math.max(s,.5),Math.min(Math.max(l,.42),.6))}),
  comp:(h,s,l)=>({alpha:hsl(h,s*.22,.93),mod:hsl(h,Math.max(s,.35),Math.min(Math.max(l,.35),.6)),accent:hsl(h+180,Math.min(Math.max(s,.6),.78),.56)}),
  ana:(h,s)=>({alpha:hsl(h,s*.3,.91),mod:hsl(h-32,Math.max(s*.7,.3),.62),accent:hsl(h+32,Math.min(Math.max(s,.6),.8),.55)}),
  tri:(h,s)=>({alpha:hsl(h,.16,.93),mod:hsl(h+120,Math.max(s*.6,.3),.58),accent:hsl(h+240,Math.min(Math.max(s,.6),.78),.56)}),
  split:(h,s)=>({alpha:hsl(h,Math.max(s*.4,.12),.9),mod:hsl(h+150,Math.max(s*.5,.3),.6),accent:hsl(h+210,Math.min(Math.max(s,.65),.8),.56)}),
  pastel:h=>({alpha:hsl(h,.55,.89),mod:hsl(h+40,.5,.8),accent:hsl(h-40,.62,.74)}),
  dark:(h,s,l)=>({alpha:hsl(h,.12,.15),mod:hsl(h,.14,.23),accent:hsl(h,Math.max(s,.6),Math.min(Math.max(l,.5),.62))}),
  retro:h=>({alpha:hsl(42,.38,.88),mod:hsl(36,.1,.66),accent:hsl(h,.62,.48)})};
const CP_NAMES={mono:"monocromo",comp:"complementario",ana:"análogo",tri:"tríada",split:"complementario dividido",pastel:"pastel",dark:"oscuro",retro:"retro"};
function cpScheme(id,base){const [h,sa,l]=toHsl(base),c=CP_SCHEMES[id](h,sa,l);
  return{alpha:c.alpha,alphaLeg:legFor(c.alpha,h,id==="dark"?c.accent:null),mod:c.mod,modLeg:legFor(c.mod,h,id==="dark"?c.accent:null),accent:c.accent,accentLeg:legFor(c.accent,h+(id==="comp"?180:0))}}
const CP={active:"alpha",undo:[],recent:store.get("keeblab-recent",[])};
function cpPush(){const t=JSON.stringify([st.theme,st.themeName,st.kcPrice,st.grad]);if(CP.undo[CP.undo.length-1]!==t){CP.undo.push(t);if(CP.undo.length>40)CP.undo.shift()}$("#cpUndo").disabled=!CP.undo.length}
function cpRecent(c){c=c.toLowerCase();CP.recent=[c,...CP.recent.filter(x=>x!==c)].slice(0,14);store.set("keeblab-recent",CP.recent);cpRenderRecent()}
function cpRenderRecent(){const r=$("#cpRecent");if(!r)return;r.textContent="";
  if(!CP.recent.length){const h=document.createElement("small");h.className="hint";h.textContent="Aún no has usado colores a mano";r.appendChild(h);return}
  CP.recent.forEach(c=>{const b=document.createElement("button");b.type="button";b.className="sw";b.style.background=c;b.title=c;b.setAttribute("aria-label","Color reciente "+c);b.dataset.rc=c;r.appendChild(b)})}
function cpSet(obj,name,anim){cpPush();Object.assign(st.theme,obj);st.themeName=name||"Personalizado";st.kcPrice=0;if(st.grad.on)st.grad.on=false;anim&&fadeAnim();render()}
function cpSync(){const t=st.theme;document.querySelectorAll(".cpHex").forEach(i=>{if(document.activeElement!==i)i.value=t[i.dataset.h].toUpperCase()});
  for(const g of["alpha","mod","accent"]){const b=document.querySelector(`.cpCr[data-fix="${g}"]`);if(!b)continue;const r=contrast(t[g],t[g+"Leg"]);
    b.textContent=r.toFixed(1).replace(".",I18N.dec);b.className="cpCr "+(r>=4.5?"ok":r>=3?"mid":"bad");b.title=`Contraste ${r.toFixed(2)}:1 ${r>=4.5?"— se lee bien":r>=3?"— justito; pulsa para mejorarlo":"— se lee mal; pulsa para arreglarlo"}`}
  document.querySelectorAll(".cpRow").forEach(r=>r.classList.toggle("on",r.dataset.g===CP.active.replace("Leg","")));
  cpPrev()}
function cpPrev(){const p=$("#cpPrev");if(!p)return;const t=st.theme,ks=[["Esc","mod",1.1],["Q","alpha",1],["W","alpha",1],["E","alpha",1],["R","alpha",1],["↵","accent",1.5]],ks2=[["⇧","mod",1.6],["","alpha",3.3],["Fn","mod",1.1]];
  const row=a=>`<div class="cpk">${a.map(([l,g,w])=>`<i style="--w:${w};--c:${t[(g==="mod"&&l==="Esc"&&st.accEsc)?"accent":g]};--l:${t[((g==="mod"&&l==="Esc"&&st.accEsc)?"accent":g)+"Leg"]}">${l}</i>`).join("")}</div>`;
  p.innerHTML=row(ks)+row(ks2)}
function cpInit(){
  const inps=document.querySelectorAll("input[data-c]");
  inps.forEach(inp=>{inp.addEventListener("focus",()=>{CP.active=inp.dataset.c;cpPush();cpSync()});inp.addEventListener("pointerdown",()=>{CP.active=inp.dataset.c;cpPush()});
    inp.addEventListener("input",()=>{st.theme[inp.dataset.c]=inp.value;st.themeName="Personalizado";st.kcPrice=0;renderSoon(true);cpSync()});
    inp.addEventListener("change",()=>cpRecent(inp.value))});
  document.querySelectorAll(".cpHex").forEach(i=>{i.addEventListener("focus",()=>{CP.active=i.dataset.h;i.select();cpSync()});
    i.addEventListener("input",()=>{let v=i.value.trim();if(!v.startsWith("#"))v="#"+v;if(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)){i.classList.remove("bad");cpPush();st.theme[i.dataset.h]="#"+hex6(v);st.themeName="Personalizado";st.kcPrice=0;
      const c=document.querySelector(`input[data-c="${i.dataset.h}"]`);if(c)c.value=st.theme[i.dataset.h];renderSoon(true);cpSync()}else i.classList.add("bad")});
    i.addEventListener("blur",()=>{i.classList.remove("bad");if(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(i.value.trim()))cpRecent(st.theme[i.dataset.h]);cpSync()});
    i.addEventListener("keydown",e=>{if(e.key==="Enter")i.blur()})});
  document.querySelectorAll(".cpCr").forEach(b=>b.addEventListener("click",()=>{const g=b.dataset.fix,t=st.theme,f=fixLeg(t[g],t[g+"Leg"]);if(f!==t[g+"Leg"])cpSet({[g+"Leg"]:f},st.themeName==="Personalizado"?"Personalizado":st.themeName+" (retocado)",1);else toast("Esa leyenda ya se lee bien")}));
  $("#cpFix").addEventListener("click",()=>{const t=st.theme,o={};let n=0;for(const g of["alpha","mod","accent"]){const f=fixLeg(t[g],t[g+"Leg"]);if(f!==t[g+"Leg"]){o[g+"Leg"]=f;n++}}
    if(n){cpSet(o,"Personalizado",1);toast(`${n} leyenda${n>1?"s":""} ajustada${n>1?"s":""} para que se lean bien`)}else toast("Todas las leyendas ya tienen buen contraste")});
  $("#cpSwap").addEventListener("click",()=>{const t=st.theme;cpSet({alpha:t.mod,alphaLeg:t.modLeg,mod:t.alpha,modLeg:t.alphaLeg},"Personalizado",1)});
  $("#cpInvert").addEventListener("click",()=>{const t=st.theme;cpSet({alpha:t.alphaLeg,alphaLeg:t.alpha,mod:t.modLeg,modLeg:t.mod,accent:t.accentLeg,accentLeg:t.accent},"Personalizado",1)});
  $("#cpUndo").addEventListener("click",()=>{const x=CP.undo.pop();if(!x)return;const [t,n,price,grad]=JSON.parse(x);st.theme=t;st.themeName=n;st.kcPrice=price;st.grad=grad;fadeAnim();render();$("#cpUndo").disabled=!CP.undo.length});
  $("#cpScheme").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;const base=$("#cpBase").value;cpSet(cpScheme(b.dataset.v,base),`Paleta ${CP_NAMES[b.dataset.v]} (${base.toUpperCase()})`,1);cpRecent(base);
    $("#cpScheme").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
  $("#cpBase").addEventListener("input",()=>{const on=$("#cpScheme").querySelector('[aria-pressed="true"]');if(on){Object.assign(st.theme,cpScheme(on.dataset.v,$("#cpBase").value));st.themeName=`Paleta ${CP_NAMES[on.dataset.v]} (${$("#cpBase").value.toUpperCase()})`;st.kcPrice=0;renderSoon(true);cpSync()}});
  $("#cpBase").addEventListener("pointerdown",cpPush);
  $("#cpRand").addEventListener("click",()=>{const ids=Object.keys(CP_SCHEMES),id=ids[Math.floor(Math.random()*ids.length)],base=hsl(Math.random()*360,.45+Math.random()*.4,.42+Math.random()*.2);
    $("#cpBase").value=base;cpSet(cpScheme(id,base),`Paleta ${CP_NAMES[id]} (${base.toUpperCase()})`,1);$("#cpScheme").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.v===id)))});
  $("#cpRecent").addEventListener("click",e=>{const b=e.target.closest("[data-rc]");if(!b)return;cpSet({[CP.active]:b.dataset.rc},"Personalizado",1)});
  if("EyeDropper" in window){const pk=$("#cpPick");pk.hidden=false;pk.addEventListener("click",async()=>{try{const r=await new window.EyeDropper().open();cpSet({[CP.active]:r.sRGBHex},"Personalizado",1);cpRecent(r.sRGBHex)}catch(e){}})}
  document.querySelectorAll(".cpRow").forEach(r=>r.addEventListener("click",e=>{if(e.target.closest(".cpCr"))return;if(!e.target.closest("input"))CP.active=r.dataset.g;cpSync()}));
  cpRenderRecent();
}

/* ============ UI ============ */
function setPressed(container,val){container.querySelectorAll("button[data-v]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===String(val))))}
function bindSeg(id,key){const c=$("#"+id);c.addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;st[key]=b.dataset.v;render()})}

function buildStaticUI(){
  $("#size").innerHTML=Object.keys(SIZES).map(k=>`<button data-v="${k}">${SIZES[k].c}</button>`).join("");
  ["size","std","lang","kana","legendPos","spaceColor","view","mode","screen","legStyle","capMat","stab"].forEach(id=>bindSeg(id,id));
  $("#stabModel").addEventListener("change",e=>{st.stabModel=e.target.value;render()});
  $("#stab").addEventListener("click",()=>{setTimeout(()=>{if(st.stabModel&&!STAB_PROD.some(p=>p.id===st.stabModel&&p.t===st.stab)){st.stabModel="";render()}},0)});
  ["floating","media","sideLight","wrist"].forEach(id=>$("#"+id).addEventListener("change",e=>{st[id]=e.target.checked;render()}));
  $("#rgbMode").addEventListener("change",e=>{st.rgbMode=e.target.value;if(st.rgbMode!=="wave")st.rgb=true;render()});
  $("#rgbColor").addEventListener("input",e=>{st.rgbColor=e.target.value;st.rgbMode="solid";st.rgb=true;render()});
  $("#camFit").addEventListener("click",()=>camTo(K3.view||"iso"));
  $("#ver").textContent=VERSION;
  $("#patId").innerHTML=Object.entries(PATTERNS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
  const gUp=()=>{K3.group&&(K3.groupN=0);render()};
  $("#gradOn").addEventListener("change",e=>{st.grad.on=e.target.checked;if(st.grad.on)st.themeName="Degradado personalizado";gUp()});
  ["gradC1","gradC2","gradC3"].forEach((id,i)=>$("#"+id).addEventListener("input",e=>{st.grad["c"+(i+1)]=e.target.value;st.grad.on=true;if(i===2)st.grad.c3=e.target.value;gUp()}));
  $("#gradC3on").addEventListener("change",e=>{st.grad.c3=e.target.checked?($("#gradC3").value||"#ffffff"):"";gUp()});
  $("#gradDir").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(b){st.grad.dir=b.dataset.v;gUp()}});
  $("#gradLeg").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(b){st.grad.leg=b.dataset.v;gUp()}});
  $("#patId").addEventListener("change",e=>{st.pat.id=e.target.value;gUp()});
  $("#patCol").addEventListener("input",e=>{st.pat.col=e.target.value;gUp()});
  $("#patOp").addEventListener("input",e=>{st.pat.op=+e.target.value;gUp()});
  document.querySelectorAll("[data-l]").forEach(e=>e.addEventListener(e.tagName==="SELECT"?"change":"input",()=>{const k=e.dataset.l;let v=e.value;
    if(k==="t")v=+v;if(k==="f"||k==="a")v=Number(v)||0;st.look[k]=v;render(k!=="scr")}));
  {const brands=[...new Set(KITS.map(k=>k.b))];$("#kitSel").innerHTML=brands.map(b=>`<optgroup label="${b}">${KITS.map((k,i)=>k.b===b?`<option value="${i}">${k.b} ${k.m}${k.caseOnly?" · solo carcasa":""} · ${k.px?"":"~"}${fmtE(k.price)}</option>`:"").join("")}</optgroup>`).join("");}
  $("#kitSel").addEventListener("change",renderKitCard);renderKitCard();
  $("#kitB").addEventListener("click",()=>applyKit(+$("#kitSel").value));
  $("#scrFile").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(!f||!f.type.startsWith("image/"))return;
    const url=URL.createObjectURL(f),im=new Image();im.onerror=()=>{URL.revokeObjectURL(url);toast("No se pudo abrir la imagen")};
    im.onload=()=>{const M=480,sc=Math.min(1,M/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(im.width*sc));cv.height=Math.max(1,Math.round(im.height*sc));
      cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(url);SCREEN.img=cv.toDataURL("image/jpeg",.9);SCREEN.el=null;
      if(!store.set("keeblab-screenimg",SCREEN.img))toast("La imagen se verá ahora, pero no se pudo guardar en el navegador");st.screen="img";render()};im.src=url});
  setInterval(()=>{if(!hasScreen()||st.screen!=="clock")return;if(st.mode==="3d"&&K3.screenTex){drawScreen(K3.screenTex.cv);K3.screenTex.tx.needsUpdate=true;K3.dirty=true}else if(st.mode!=="3d")renderKeyboard()},30000);
  $("#autoRot").addEventListener("click",()=>{K3.auto=!K3.auto;if(K3.ctl){K3.ctl.autoRotate=K3.auto;K3.dirty=true}$("#autoRot").setAttribute("aria-pressed",String(K3.auto))});
  document.querySelectorAll("[data-cam]").forEach(b=>b.addEventListener("click",()=>camTo(b.dataset.cam)));
  $("#material").innerHTML=Object.entries(MATERIALS).map(([k,m])=>`<option value="${k}">${m.n}</option>`).join("");
  $("#material").addEventListener("change",e=>{st.material=e.target.value;render()});
  const cs=$("#caseSw");
  CASE_COLORS.forEach(([n,c])=>{const b=document.createElement("button");b.className="sw";b.style.background=c;b.title=n;b.setAttribute("aria-label",n);b.dataset.c=c;cs.appendChild(b)});
  cs.addEventListener("click",e=>{const b=e.target.closest(".sw");if(!b)return;st.caseColor=b.dataset.c;render()});
  $("#caseColor").addEventListener("input",e=>{st.caseColor=e.target.value;renderSoon(true)});
  const th=$("#themes");
  renderThemes();
  th.addEventListener("click",e=>{
    const x=e.target.closest(".x");
    if(x){const i=+x.dataset.i,pk=myPacks[i];if(pk&&confirm(I18N.T(`¿Borrar el pack "${pk.name}"?`))){myPacks.splice(i,1);store.set("keeblab-packs",myPacks);renderThemes();render()}return}
    const b=e.target.closest(".theme");if(!b)return;applyPack(packList(b.dataset.g)[+b.dataset.i]);});
  $("#packSave").addEventListener("click",savePack);
  $("#packPhoto").addEventListener("click",openPhoto);
  initPaint();initPhoto();
  cpInit();
  $("#profile").innerHTML=Object.entries(PROFILES).map(([k,p])=>`<option value="${k}">${p.n}</option>`).join("");
  $("#profile").addEventListener("change",e=>{st.profile=e.target.value;render()});
  ["accEsc","accEnter","accArrows"].forEach(id=>$("#"+id).addEventListener("change",e=>{st[id]=e.target.checked;render()}));
  $("#name").addEventListener("input",e=>{st.name=e.target.value;renderSoon(true);if(K3.screenTex&&st.screen==="name"){drawScreen(K3.screenTex.cv);K3.screenTex.tx.needsUpdate=true;K3.dirty=true}});
  $("#bg").innerHTML=BGS.map((b,i)=>`<option value="${i}">${b[0]}</option>`).join("");
  $("#camSel").addEventListener("change",e=>camTo(e.target.value));
  $("#bg").addEventListener("change",e=>{st.bg=+e.target.value;render()});
  // switches
  $("#swType").innerHTML=TYPE_FILTERS.map(([v,n])=>`<button data-v="${v}">${n}</button>`).join("");
  $("#swType").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;swF.type=b.dataset.v;renderSwList()});
  $("#swSearch").addEventListener("input",e=>{swF.q=e.target.value.trim().toLowerCase();renderSwList()});
  $("#swBrand").addEventListener("change",e=>{swF.brand=e.target.value;renderSwList()});
  $("#swList").addEventListener("click",e=>{const b=e.target.closest(".swi");if(!b)return;const s=allSw()[+b.dataset.i];if(!s)return;
    if(!swCompat(s)){toast(`${s.brand} ${s.name} no es compatible: este teclado es ${PLAT[st.plat].toLowerCase()}. ${st.plat==="he"?"Solo admite switches magnéticos.":st.plat==="mx"?"Los magnéticos necesitan un PCB Hall effect.":"Cambia el tipo de PCB si vas a montar otro."}`);return}
    st.sw=Object.assign({},s);render()});
  $("#plat").addEventListener("change",e=>{st.plat=e.target.value;ensureCompat();renderSwList();render()});
  $("#cType").innerHTML=Object.entries(TYPES).map(([k,n])=>`<option value="${k}">${n}</option>`).join("");
  $("#cHousing").innerHTML=Object.entries(HOUSING_N).map(([k,n])=>`<option value="${k}">${n}</option>`).join("");
  $("#cAdd").addEventListener("click",addCustom);
  $("#cClear").addEventListener("click",()=>{if(!customSw.length)return toast("No tienes switches propios");if(!confirm(I18N.T("¿Borrar todos tus switches personalizados?")))return;customSw=[];store.set("keeblab-custom-sw",customSw);fillBrands();renderSwList();toast("Switches propios borrados")});
  fillBrands();renderSwList();
  // toolbar
  $("#shareB").addEventListener("click",share);
  $("#pngB").addEventListener("click",exportPNG);
  $("#presB").addEventListener("click",()=>document.body.classList.add("present"));
  $("#exitP").addEventListener("click",()=>document.body.classList.remove("present"));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")document.body.classList.remove("present")});
  $("#randB").addEventListener("click",()=>randomBuild());
  // builds guardados
  const brands=[...new Set(PRESETS.map(p=>p[0]))];
  $("#preset").innerHTML=brands.map(b=>`<optgroup label="${b}">${PRESETS.map((p,i)=>p[0]===b?`<option value="${i}">${p[0]} ${p[1]} · ${p[2].priceX?"":"~"}${fmtE(p[2].price)}</option>`:"").join("")}</optgroup>`).join("");
  const pvar={i:0};
  const drawVars=()=>{const pr=PRESETS[+$("#preset").value],v=pr&&pr[2].vars,box=$("#presetVar");$("#presetVarBox").hidden=!v;box.textContent="";if(!v)return;
    v.forEach((x,j)=>{const b=document.createElement("button");b.dataset.v=j;b.setAttribute("aria-pressed",String(j===pvar.i));
      b.innerHTML=`<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${x.c};border:1px solid rgba(255,255,255,.35);margin-right:6px;vertical-align:-1px"></span>`;b.append(x.n);box.appendChild(b)})};
  $("#preset").addEventListener("change",()=>{pvar.i=0;drawVars()});
  $("#presetVar").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;pvar.i=+b.dataset.v;drawVars();applyPreset(+$("#preset").value,pvar.i)});
  $("#presetB").addEventListener("click",()=>applyPreset(+$("#preset").value,pvar.i));drawVars();
  $("#fileSave").addEventListener("click",saveFile);
  $("#fileOpen").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(f)openFile(f)});
  document.addEventListener("dragover",e=>{if([...(e.dataTransfer||{}).types||[]].includes("Files"))e.preventDefault()});
  document.addEventListener("drop",e=>{const f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f&&/\.(keeblab|json)$/i.test(f.name)){e.preventDefault();openFile(f)}});
  $("#rgb").addEventListener("change",e=>{st.rgb=e.target.checked;render()});
  $("#saveB").addEventListener("click",saveBuild);
  $("#loadB").addEventListener("click",loadBuild);
  $("#delB").addEventListener("click",delBuild);
  fillSaved();
}
function fillBrands(){
  const brands=[...new Set(allSw().map(s=>s.brand))].sort((a,b)=>a.localeCompare(b));
  if(swF.brand&&!brands.includes(swF.brand))swF.brand="";
  $("#swBrand").innerHTML=`<option value="">Todas las marcas</option>`+brands.map(b=>`<option>${b.replace(/</g,"&lt;")}</option>`).join("");
  $("#swBrand").value=swF.brand;
}
function renderSwList(){
  setPressed($("#swType"),swF.type);
  const list=$("#swList");list.textContent="";
  const all=allSw();let n=0;
  all.forEach((s,i)=>{
    if(swF.brand&&s.brand!==swF.brand)return;
    if(swF.type!=="all"){if(swF.type==="S"){if(!["SL","ST"].includes(s.type))return}else if(swF.type==="L"){if(s.type!=="L")return}else if(swF.type==="T"){if(s.type!=="T")return}else if(swF.type==="HE"){if(!["HE","AO"].includes(s.type))return}else if(s.type!==swF.type)return}
    if(swF.q&&!(`${s.brand} ${s.name} ${TYPES[s.type]}`.toLowerCase().includes(swF.q)))return;
    n++;
    const b=document.createElement("button");b.className="swi"+(swCompat(s)?"":" nc");b.dataset.i=i;b.setAttribute("role","option");
    if(!swCompat(s)){b.title="No compatible con el PCB de este teclado";b.setAttribute("aria-disabled","true")}
    const sel=s.brand===st.sw.brand&&s.name===st.sw.name;b.setAttribute("aria-pressed",String(sel));
    const d=document.createElement("i");d.className="dot";d.style.background=s.stem;b.appendChild(d);
    const nm=document.createElement("span");nm.className="nm";
    const bb=document.createElement("b");bb.textContent=s.name;nm.appendChild(bb);
    if(i>=BASE_SW.length){const t=document.createElement("span");t.className="tag";t.textContent="propio";nm.appendChild(t)}
    if(!swCompat(s)){const t=document.createElement("span");t.className="tag";t.textContent="no compatible";nm.appendChild(t)}
    const sm=document.createElement("small");sm.textContent=`${s.brand} · ${TYPES[s.type]}`;nm.appendChild(sm);b.appendChild(nm);
    const f=document.createElement("span");f.className="f";f.textContent=(s.force?`${s.force} gf`:s.bottom?`↓${s.bottom}`:"—")+(s.eur?` · ${s.ex?"":"~"}${fmtE(s.eur)}`:"");if(s.v){const t=document.createElement("span");t.className="tag ok";t.textContent="✓";t.title="Especificación comprobada con fuente";nm.firstChild.after(t)}b.appendChild(f);
    list.appendChild(b);
  });
  $("#swCount").textContent=`${n} de ${all.length} switches · ✓ = datos comprobados con ficha del fabricante o tienda; el resto son orientativos. "act." es la fuerza de actuación y "fondo" la de tope. Precio por switch en tiendas de la UE (nov 2026); "~" = estimado (convertido de tiendas de fuera de la UE o por serie).`;
}
function updateSwSel(){$("#swList").querySelectorAll(".swi").forEach(b=>{const s=allSw()[+b.dataset.i];b.setAttribute("aria-pressed",String(!!s&&s.brand===st.sw.brand&&s.name===st.sw.name))})}
function renderSwCur(){
  const s=st.sw,c=$("#swCur");c.textContent="";
  const d=document.createElement("i");d.className="dot";d.style.background=s.stem;c.appendChild(d);
  const w=document.createElement("div");const b=document.createElement("b");b.textContent=`${s.brand} ${s.name}`;w.appendChild(b);
  const sp=document.createElement("span");sp.textContent=swLine(s)+(s.type==="EC"?" · no compatible MX":"")+(s.type==="HE"?" · solo placas HE":"")+(s.type==="AO"?" · solo teclados Razer ópticos":"")+(swCompat(s)?"":" · ⚠ no compatible con este PCB")+(s.v?" · ✓ comprobado":" · valores orientativos")+(s.eur?` · ${s.ex?"":"≈ "}${fmtE(s.eur)}/ud (${keyCount(buildLayout(st.size,st.std==="iso").keys)} uds ≈ ${fmtE(s.eur*keyCount(buildLayout(st.size,st.std==="iso").keys))})`:/de serie/i.test(s.name)?" · viene con el teclado":"");w.appendChild(sp);if(!s.stock&&!/de serie/i.test(s.name))w.appendChild(buyLinks(`${s.brand} ${s.name} switches`,"sm"));c.appendChild(w);
  const snd=document.createElement("button");snd.className="btn snd";snd.type="button";snd.innerHTML=ico("volume-2")+"Sonido";snd.title="Abre en YouTube el sound test de este switch";
  snd.addEventListener("click",()=>{const stock=/de serie/i.test(s.name),q=stock?`${st.name||s.brand} keyboard sound test`:`${s.brand} ${s.name.replace(/\(.*?\)/g,"")} switch sound test`;window.open("https://www.youtube.com/results?search_query="+encodeURIComponent(q.replace(/\s+/g," ").trim()),"_blank","noopener")});c.appendChild(snd);
}
function addCustom(){
  const brand=$("#cBrand").value.trim(),name=$("#cName").value.trim();
  if(!brand||!name)return toast("Pon al menos marca y modelo");
  const s={brand:brand.slice(0,40),name:name.slice(0,60),type:$("#cType").value,force:Number($("#cForce").value)||null,travel:Number($("#cTravel").value)||4,pre:null,stem:$("#cStem").value,housing:$("#cHousing").value};
  customSw=customSw.filter(x=>!(x.brand===s.brand&&x.name===s.name));customSw.push(s);
  if(!store.set("keeblab-custom-sw",customSw))toast("Añadido (no se pudo guardar en el navegador)");else toast("Switch añadido");
  st.sw=Object.assign({},s);fillBrands();renderSwList();render();
}
/* packs de keycaps */
const ALI=[["Taro Paste (CyberHole, degradado lavanda y rosa)",{"alpha":"#d7b9e6","alphaLeg":"#ffffff","mod":"#b497df","modLeg":"#ffffff","accent":"#b497df","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ad8fdc","c2":"#e8a9c3","c3":"#efbdb5","dir":"h","leg":"theme"},"profile":"cherry","price":39.99,"keyOv":{"esc":{"cap":"#ad8fdc","leg":"#ffffff"},"bksp":{"cap":"#ad8fdc","leg":"#ffffff"},"tab":{"cap":"#ad8fdc","leg":"#ffffff"},"caps":{"cap":"#ad8fdc","leg":"#ffffff"},"lshift":{"cap":"#ad8fdc","leg":"#ffffff"},"rshift":{"cap":"#ad8fdc","leg":"#ffffff"},"lctrl":{"cap":"#ad8fdc","leg":"#ffffff"},"lwin":{"cap":"#ad8fdc","leg":"#ffffff"},"lalt":{"cap":"#ad8fdc","leg":"#ffffff"},"ralt":{"cap":"#ad8fdc","leg":"#ffffff"},"fn":{"cap":"#ad8fdc","leg":"#ffffff"},"menu":{"cap":"#ad8fdc","leg":"#ffffff"},"rwin":{"cap":"#ad8fdc","leg":"#ffffff"},"rctrl":{"cap":"#ad8fdc","leg":"#ffffff"},"up":{"cap":"#ad8fdc","leg":"#ffffff"},"down":{"cap":"#ad8fdc","leg":"#ffffff"},"left":{"cap":"#ad8fdc","leg":"#ffffff"},"right":{"cap":"#ad8fdc","leg":"#ffffff"},"f9":{"cap":"#ad8fdc","leg":"#ffffff"},"f10":{"cap":"#ad8fdc","leg":"#ffffff"},"f11":{"cap":"#ad8fdc","leg":"#ffffff"},"f12":{"cap":"#ad8fdc","leg":"#ffffff"},"prtsc":{"cap":"#ad8fdc","leg":"#ffffff"},"scrlk":{"cap":"#ad8fdc","leg":"#ffffff"},"pause":{"cap":"#ad8fdc","leg":"#ffffff"},"ins":{"cap":"#ad8fdc","leg":"#ffffff"},"del":{"cap":"#ad8fdc","leg":"#ffffff"},"home":{"cap":"#ad8fdc","leg":"#ffffff"},"end":{"cap":"#ad8fdc","leg":"#ffffff"},"pgup":{"cap":"#ad8fdc","leg":"#ffffff"},"pgdn":{"cap":"#ad8fdc","leg":"#ffffff"},"numlk":{"cap":"#ad8fdc","leg":"#ffffff"},"kpenter":{"cap":"#ad8fdc","leg":"#ffffff"}}}],
["Carbon Purple (morado y crema)",{"alpha":"#29223f","alphaLeg":"#f2f0f5","mod":"#5a4f7e","modLeg":"#f2f0f5","accent":"#ece7dc","accentLeg":"#29223f"},{"accEsc":true,"accEnter":true,"accArrows":true,"spaceColor":"accent","profile":"cherry","keyOv":{"f1":{"cap":"#29223f","leg":"#f2f0f5"},"f2":{"cap":"#29223f","leg":"#f2f0f5"},"f3":{"cap":"#29223f","leg":"#f2f0f5"},"f4":{"cap":"#29223f","leg":"#f2f0f5"},"f9":{"cap":"#29223f","leg":"#f2f0f5"},"f10":{"cap":"#29223f","leg":"#f2f0f5"},"f11":{"cap":"#29223f","leg":"#f2f0f5"},"f12":{"cap":"#29223f","leg":"#f2f0f5"}}}],
["TAPTEMPO negro (kana rojo)",{"alpha":"#151517","alphaLeg":"#f2f2f2","mod":"#151517","modLeg":"#f2f2f2","accent":"#ecebe7","accentLeg":"#151517"},{"kana":"sub","kanaCol":"#d81f2a","price":28.39,"accEsc":true,"accEnter":true,"accArrows":true,"spaceColor":"accent","profile":"cherry"}],
["MoonLight (morado y rosa)",{"alpha":"#f1eee9","alphaLeg":"#5f5675","mod":"#5f5675","modLeg":"#f1eee9","accent":"#d9b2b1","accentLeg":"#5f5675"},{"price":31.39,"accEsc":true,"accEnter":true,"accArrows":true,"spaceColor":"accent","profile":"cherry","keyOv":{"f1":{"cap":"#f1eee9","leg":"#5f5675"},"f2":{"cap":"#f1eee9","leg":"#5f5675"},"f3":{"cap":"#f1eee9","leg":"#5f5675"},"f4":{"cap":"#f1eee9","leg":"#5f5675"},"f9":{"cap":"#f1eee9","leg":"#5f5675"},"f10":{"cap":"#f1eee9","leg":"#5f5675"},"f11":{"cap":"#f1eee9","leg":"#5f5675"},"f12":{"cap":"#f1eee9","leg":"#5f5675"}}}],
["Degradado atardecer",{"alpha":"#ff9a5a","alphaLeg":"#3a2030","mod":"#ff6f91","modLeg":"#3a2030","accent":"#8a5cff","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ffb35c","c2":"#ff6f91","c3":"#8a5cff","dir":"h","leg":"auto"},"price":13.0}],["Degradado océano",{"alpha":"#5fd3e6","alphaLeg":"#0d2238","mod":"#2f7fd8","modLeg":"#ffffff","accent":"#123a6b","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#9ff0f2","c2":"#3d9be0","c3":"#13306b","dir":"v","leg":"auto"},"price":13.0}],["Degradado aurora",{"alpha":"#6ee7b7","alphaLeg":"#0f2a2a","mod":"#3bb4c9","modLeg":"#0f2a2a","accent":"#7b5cff","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#7cf0b0","c2":"#38b6d8","c3":"#7b5cff","dir":"d","leg":"auto"},"price":13.0}],["Degradado sakura",{"alpha":"#ffffff","alphaLeg":"#a8546f","mod":"#f7c6d6","modLeg":"#a8546f","accent":"#e88aa8","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ffffff","c2":"#f4a7c0","c3":"","dir":"v","leg":"theme"},"price":12.0}],["Degradado fuego",{"alpha":"#ffd23f","alphaLeg":"#3a1a10","mod":"#ff7a2f","modLeg":"#3a1a10","accent":"#d7263d","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ffe14d","c2":"#ff7a2f","c3":"#c81d3a","dir":"h","leg":"auto"},"price":13.0}],["Degradado menta y lima",{"alpha":"#d8f8b8","alphaLeg":"#1f3a2a","mod":"#8fe3c0","modLeg":"#1f3a2a","accent":"#2fbf9b","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#e9ff9e","c2":"#7fe0c4","c3":"","dir":"d","leg":"auto"},"price":12.0}],["Degradado lavanda",{"alpha":"#efe6ff","alphaLeg":"#3c2a6b","mod":"#b9a0f0","modLeg":"#3c2a6b","accent":"#6b46c1","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#f5efff","c2":"#9b7be8","c3":"#4c2a9e","dir":"v","leg":"auto"},"price":13.0}],["Degradado de color (elige tú)",{"alpha":"#ff7a59","alphaLeg":"#ffffff","mod":"#8a5cff","modLeg":"#ffffff","accent":"#8a5cff","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ff7a59","c2":"#8a5cff","c3":"","dir":"h","leg":"auto"},"price":12.0}],["Casita de caramelo (MOA pastel)",{"alpha":"#fff6ea","alphaLeg":"#6b5a50","mod":"#cdeedd","modLeg":"#4f6b5a","accent":"#f6b7c8","accentLeg":"#6b3a4a"},{"grad":{"on":true,"c1":"#f8d7e3","c2":"#d3eedf","c3":"#fbe8b6","dir":"v","leg":"theme"},"profile":"moa","price":33.0}],["Macarons pastel",{"alpha":"#fdf1e6","alphaLeg":"#7a6a62","mod":"#bfe3f2","modLeg":"#4a6a7a","accent":"#f7c1d9","accentLeg":"#7a3a55"},{"profile":"moa","price":25.0}],["Pudding blanco",{"alpha":"#f6f6f4","alphaLeg":"#2a2a2e","mod":"#f6f6f4","modLeg":"#2a2a2e","accent":"#f6f6f4","accentLeg":"#2a2a2e"},{"capMat":"PUD","price":11.5}],["Pudding negro",{"alpha":"#1d1e21","alphaLeg":"#e8e8e8","mod":"#1d1e21","modLeg":"#e8e8e8","accent":"#1d1e21","accentLeg":"#e8e8e8"},{"capMat":"PUD","price":11.5}],["Pudding rosa",{"alpha":"#f7c6d6","alphaLeg":"#5a2a3a","mod":"#f7c6d6","modLeg":"#5a2a3a","accent":"#f7c6d6","accentLeg":"#5a2a3a"},{"capMat":"PUD","price":11.5}],["Cristal transparente",{"alpha":"#e9eef3","alphaLeg":"#ffffff","mod":"#e9eef3","modLeg":"#ffffff","accent":"#e9eef3","accentLeg":"#ffffff"},{"capMat":"JEL","price":11.4}],["Gelatina morada",{"alpha":"#b49cff","alphaLeg":"#ffffff","mod":"#8a6ae8","modLeg":"#ffffff","accent":"#6a48d8","accentLeg":"#ffffff"},{"capMat":"JEL","price":11.4}],["Gelatina verde",{"alpha":"#8fe8a8","alphaLeg":"#ffffff","mod":"#4fc97a","modLeg":"#ffffff","accent":"#2a9e58","accentLeg":"#ffffff"},{"capMat":"JEL","price":11.4}],["Gelatina blanca",{"alpha":"#f4f6f8","alphaLeg":"#9aa3ad","mod":"#f4f6f8","modLeg":"#9aa3ad","accent":"#f4f6f8","accentLeg":"#9aa3ad"},{"capMat":"JEL","price":16.3}],["Gelatina arcoíris",{"alpha":"#ff9aa2","alphaLeg":"#ffffff","mod":"#a0c4ff","modLeg":"#ffffff","accent":"#bdb2ff","accentLeg":"#ffffff"},{"capMat":"JEL","grad":{"on":true,"c1":"#ff9aa2","c2":"#ffe08a","c3":"#9ad0ff","dir":"h","leg":"auto"},"price":14.0}],["Mecha morado y verde",{"alpha":"#5b2a86","alphaLeg":"#9cf05a","mod":"#2a1840","modLeg":"#9cf05a","accent":"#8ee04a","accentLeg":"#2a1840"},{"price":12.3}],["Mecha rojo",{"alpha":"#c4262e","alphaLeg":"#f4f4f4","mod":"#2a2a2e","modLeg":"#f08a24","accent":"#f08a24","accentLeg":"#1d1e21"},{"price":12.3}],["Neón cyberpunk",{"alpha":"#fcee0a","alphaLeg":"#111111","mod":"#141418","modLeg":"#00f0ff","accent":"#ff2a6d","accentLeg":"#111111"},{"pat":{"id":"glitch","col":"#00f0ff","op":0.5},"price":20.0}],["Noche cyberpunk",{"alpha":"#14111f","alphaLeg":"#ff2a6d","mod":"#0d0b16","modLeg":"#05d9e8","accent":"#ff2a6d","accentLeg":"#0d0b16"},{"pat":{"id":"circuit","col":"#05d9e8","op":0.45},"legStyle":"shine","price":20.0}],["Perla blanca y negra (tipo skin)",{"alpha":"#f4f3f1","alphaLeg":"#1d1e21","mod":"#1d1e21","modLeg":"#f4f3f1","accent":"#e8a0c8","accentLeg":"#1d1e21"},{"pat":{"id":"marble","col":"#1d1e21","op":0.55},"price":28.0}],["Perla negra",{"alpha":"#1d1e21","alphaLeg":"#f4f3f1","mod":"#f4f3f1","modLeg":"#1d1e21","accent":"#6fd6d0","accentLeg":"#1d1e21"},{"pat":{"id":"marble","col":"#f4f3f1","op":0.5},"price":28.0}],["Telaraña",{"alpha":"#121214","alphaLeg":"#f2f2f2","mod":"#121214","modLeg":"#f2f2f2","accent":"#121214","accentLeg":"#f2f2f2"},{"pat":{"id":"web","col":"#e9e9e9","op":0.8},"price":10.5}],["Telaraña neón",{"alpha":"#0e0e10","alphaLeg":"#ffffff","mod":"#0e0e10","modLeg":"#ffffff","accent":"#0e0e10","accentLeg":"#ffffff"},{"pat":{"id":"web","col":"#d8d8ff","op":0.65},"legStyle":"shine","price":35.4}],["Fantasma morado",{"alpha":"#6a4c9c","alphaLeg":"#f4e8ff","mod":"#3a2a5c","modLeg":"#f4e8ff","accent":"#e0457b","accentLeg":"#ffffff"},{"pat":{"id":"stars","col":"#b89cff","op":0.35},"price":22.0}],["Runas azules",{"alpha":"#ecebe6","alphaLeg":"#2a5bd7","mod":"#1f3a68","modLeg":"#e9eefc","accent":"#2a5bd7","accentLeg":"#ffffff"},{"pat":{"id":"circuit","col":"#2a5bd7","op":0.25},"price":21.0}],["Retro anime rojo",{"alpha":"#f6efe6","alphaLeg":"#c4262e","mod":"#c4262e","modLeg":"#f6efe6","accent":"#f2a0b0","accentLeg":"#c4262e"},{"price":16.5}],["Carmesí",{"alpha":"#c81d3a","alphaLeg":"#f4f4f4","mod":"#1d1e21","modLeg":"#c81d3a","accent":"#f4f4f4","accentLeg":"#c81d3a"},{"price":20.8}],["Luz de luna",{"alpha":"#f2eefb","alphaLeg":"#5b4a8a","mod":"#8a78c8","modLeg":"#ffffff","accent":"#5b4a8a","accentLeg":"#ffffff"},{"price":26.0}],["Galaxia",{"alpha":"#1a1f4a","alphaLeg":"#e9e6ff","mod":"#0f1230","modLeg":"#c9c2ff","accent":"#ff7ad9","accentLeg":"#0f1230"},{"pat":{"id":"stars","col":"#ffffff","op":0.75},"price":24.0}],["Ola japonesa",{"alpha":"#f3ecdc","alphaLeg":"#1f3a68","mod":"#1f3a68","modLeg":"#f3ecdc","accent":"#c4262e","accentLeg":"#f3ecdc"},{"pat":{"id":"waves","col":"#2d5a9c","op":0.4},"price":26.0}],["Pétalos de sakura",{"alpha":"#fff3f6","alphaLeg":"#a8546f","mod":"#f7c6d6","modLeg":"#7a3a55","accent":"#e88aa8","accentLeg":"#ffffff"},{"pat":{"id":"sakura","col":"#f08aaa","op":0.6},"price":24.0}],["Camuflaje",{"alpha":"#6b7a4a","alphaLeg":"#f1f0e6","mod":"#3e4a2c","modLeg":"#f1f0e6","accent":"#c2a46a","accentLeg":"#2a2a1e"},{"pat":{"id":"camo","col":"#2f3a22","op":0.6},"price":22.0}],["Vaporwave",{"alpha":"#ff9ad5","alphaLeg":"#2a1450","mod":"#7ae7ff","modLeg":"#2a1450","accent":"#b28dff","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ff9ad5","c2":"#b28dff","c3":"#7ae7ff","dir":"d","leg":"auto"},"pat":{"id":"grid","col":"#ffffff","op":0.35},"price":18.0}],["Circuito PCB",{"alpha":"#1f5a3a","alphaLeg":"#e9d58a","mod":"#123a26","modLeg":"#e9d58a","accent":"#d9a43a","accentLeg":"#123a26"},{"pat":{"id":"circuit","col":"#d9a43a","op":0.5},"price":20.0}],["Minimalista blanco",{"alpha":"#f6f6f4","alphaLeg":"#9aa0a8","mod":"#f6f6f4","modLeg":"#9aa0a8","accent":"#f6f6f4","accentLeg":"#9aa0a8"},{"price":15.2}],["Café latte",{"alpha":"#efe2cf","alphaLeg":"#5a3e2b","mod":"#8a5e3c","modLeg":"#f6ecdd","accent":"#c08552","accentLeg":"#ffffff"},{"price":19.0}],["Matcha",{"alpha":"#e9efd8","alphaLeg":"#4a5a2c","mod":"#9cb36b","modLeg":"#2f3a1c","accent":"#5a7a2c","accentLeg":"#f4f0e2"},{"price":19.0}],["Rayas diagonales",{"alpha":"#f4f4f4","alphaLeg":"#1d1e21","mod":"#1d1e21","modLeg":"#f4f4f4","accent":"#ffcc00","accentLeg":"#1d1e21"},{"pat":{"id":"stripes","col":"#ffcc00","op":0.35},"price":16.0}]]; // packs típicos de AliExpress (nombres propios; precios orientativos de AliExpress España, oct. 2026)
/* precio real de cada set (kit base) y del clon de AliExpress. Los GMK de la lista son group buys ya cerrados:
   el "real" es la estimación de reventa del kit base en Milktooth (o el precio en tienda si hay existencias), pasado a euros (~0,87 €/$).
   El clon (PBT sublimado, ~129 teclas) es orientativo: en AliExpress varía entre ~20 y 45 € según vendedor y número de teclas. */
const GMK_PRICE={
  "Olivia Light":{u:100,r:85,k:"reventa (Olivia Nº3)",c:30},"Olivia Dark":{u:100,r:85,k:"reventa (Olivia Nº3)",c:30},
  "Botanical":{u:100,r:85,k:"reventa",c:28},"Laser":{u:115,r:100,k:"reventa (R2 Cyberdeck)",c:30},"8008":{u:85,r:75,k:"reventa",c:28},
  "9009":{u:150,r:130,k:"reventa (R3)",c:28},"Bento":{u:140,r:120,k:"reventa (R2)",c:28},"Red Samurai":{u:120,r:105,k:"reventa (R2)",c:32},
  "Night Sakura":{u:120,r:105,k:"reventa",c:30,m:"JTK"},"Blue Samurai":{u:75,r:65,k:"reventa",c:32},"Dracula":{u:110,r:95,k:"reventa",c:28},
  "WoB":{u:158,r:135,k:"nuevo en tienda (GMK CYL WoB)",c:25},"BoW":{u:80,r:70,k:"reventa (CYL BoW)",c:25},"Godspeed":{u:90,r:80,k:"reventa",c:30},
  "Mizu":{u:150,r:130,k:"reventa",c:28},"Taro":{u:200,r:175,k:"reventa (R2)",c:28},"Nautilus":{u:150,r:130,k:"reventa (R2)",c:28},
  "Hennessey":{u:70,r:60,k:"reventa",c:25},"Striker":{u:120,r:105,k:"reventa (R2)",c:28},"Metropolis":{u:100,r:85,k:"reventa (R2)",c:30},
  "Shoko":{u:null,r:null,k:"sin datos fiables",c:28},"Café":{u:250,r:215,k:"reventa",c:28},"Pulse":{u:80,r:70,k:"reventa",c:28},
  "Arctic":{u:100,r:85,k:"reventa",c:28},"Jamon":{u:115,r:100,k:"nuevo en tienda (GMK CYL Jamon)",c:30}};
const gmkKey=n=>String(n||"").replace(/^GMK /,"");
function gmkInfo(n){const p=GMK_PRICE[gmkKey(n)];return p&&GMK.some(g=>gmkKey(g[0])===gmkKey(n))?p:null}
function gmkLabel(n){const p=gmkInfo(n);if(!p)return"";return`${p.m||"GMK"} original ${p.r?"≈ "+fmtE(p.r):"sin precio fiable"} (${p.m==="JTK"?"ABS":"ABS doble inyección"}; clon PBT en AliExpress ~${fmtE(p.c)})`}
function packList(g){return g==="b"?THEMES:g==="g"?GMK:g==="a"?ALI:myPacks.map(p=>[p.name,p.theme,p])}
function renderThemes(){
  const th=$("#themes");th.textContent="";
  const add=(title,g,list)=>{if(!list.length)return;const h=document.createElement("div");h.className="tgroup";h.textContent=title;th.appendChild(h);
    list.forEach(([n,t],i)=>{const b=document.createElement("div");b.className="theme";b.dataset.g=g;b.dataset.i=i;b.setAttribute("role","button");b.tabIndex=0;
      const ex=g==="a"?list[i][2]:null,gr=ex&&ex.grad;
      b.innerHTML=gr?`<div class="bar" style="background:linear-gradient(90deg,${gr.c1},${gr.c3?gr.c2+","+gr.c3:gr.c2})"></div>`:`<div class="bar"><i style="background:#${hex6(t.alpha)}"></i><i style="background:#${hex6(t.mod)}"></i><i style="background:#${hex6(t.accent)}"></i></div>`;
      if(ex&&ex.price)b.title=`${n} · ~${fmtE(ex.price)} en AliExpress${ex.capMat==="PUD"?" · pudding":ex.capMat==="JEL"?" · translúcidas":""}`;
      if(g==="g"){const gp=gmkInfo(n);if(gp){b.title=`${gp.m||"GMK"} ${gmkKey(n)} · kit base ${gp.r?"≈ "+fmtE(gp.r)+" ("+gp.k+")":gp.k} · clon en AliExpress ~${fmtE(gp.c)}`;const pr=document.createElement("small");pr.className="tprice";pr.textContent=`${gp.r?fmtE(gp.r):"—"} (clon ${fmtE(gp.c)})`;b._pr=pr}}
      b.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target===b){e.preventDefault();b.click()}});
      const sp=document.createElement("span");sp.textContent=n.replace(/^GMK /,"");b.appendChild(sp);if(b._pr)sp.appendChild(b._pr);
      if(g==="m"){const x=document.createElement("button");x.className="x";x.dataset.i=i;x.textContent="×";x.title="Borrar pack";x.setAttribute("aria-label","Borrar pack "+n);b.appendChild(x)}
      th.appendChild(b)})};
  add("Mis packs","m",packList("m"));add("Estilo AliExpress","a",ALI);add("Estilo GMK","g",GMK);add("Básicos","b",THEMES);
}
function applyPack(pk){if(!pk)return;const [n,t,full]=pk;st.theme={};for(const c in DEFAULT.theme)st.theme[c]="#"+hex6(t[c]||DEFAULT.theme[c]);st.themeName=String(n).slice(0,50);
  { // degradado, estampado, material y perfil del pack (o se quitan si el pack no los trae)
    const ex=full||{};st.grad=Object.assign({},DEFAULT.grad,ex.grad||{on:false});st.pat=Object.assign({},DEFAULT.pat,ex.pat||{});st.kcPrice=ex.price||(gmkInfo(n)&&gmkInfo(n).r)||0;
    if(ex.capMat)st.capMat=ex.capMat;else if(st.capMat==="PUD"||st.capMat==="JEL")st.capMat="PBT";
    if(ex.profile)st.profile=ex.profile;if(ex.legStyle)st.legStyle=ex.legStyle;
    st.kanaCol=ex.kanaCol||""; // el kana del pack (p. ej. rojo) o el mismo color que la leyenda
    if(ex.kana)st.kana=ex.kana;else if(applyPack.kana)st.kana="off";applyPack.kana=!!ex.kana}
  if(applyPack.ov){for(const k in applyPack.ov)if(st.keyOv[k]&&JSON.stringify(st.keyOv[k])===applyPack.ov[k])delete st.keyOv[k];applyPack.ov=null} // quita las teclas especiales del pack anterior (si no las has tocado)
  if(full){if(full.keyOv&&Object.keys(full.keyOv).length){st.keyOv=Object.assign({},st.keyOv,cleanOv(full.keyOv));applyPack.ov={};for(const k in full.keyOv)applyPack.ov[k]=JSON.stringify(st.keyOv[k])}["accEsc","accEnter","accArrows"].forEach(k=>{if(typeof full[k]==="boolean")st[k]=full[k]});if(["alpha","mod","accent"].includes(full.spaceColor))st.spaceColor=full.spaceColor}
  render()}
function savePack(){
  const def=st.themeName&&st.themeName!=="Personalizado"&&!/^GMK /.test(st.themeName)&&!THEMES.some(t=>t[0]===st.themeName)?st.themeName:"";
  const name=(prompt(I18N.T("Nombre del pack:"),def)||"").trim().slice(0,40);if(!name)return;
  const pk={name,theme:Object.assign({},st.theme),keyOv:JSON.parse(JSON.stringify(st.keyOv)),accEsc:st.accEsc,accEnter:st.accEnter,accArrows:st.accArrows,spaceColor:st.spaceColor};
  const i=myPacks.findIndex(p=>p.name===name);if(i>=0)myPacks[i]=pk;else myPacks.unshift(pk);
  st.themeName=name;
  toast(store.set("keeblab-packs",myPacks)?"Pack guardado":"No se pudo guardar en este navegador");renderThemes();render();
}
/* pincel de keycaps sueltas */
const PAINT={on:false,down:null,mode:"art",art:"heart",bg:{}}; // bg: fondo elegido por artisan
function initPaint(){
  $("#paintB").addEventListener("click",()=>setPaint(!PAINT.on));
  $("#pClear").addEventListener("click",()=>{if(!Object.keys(st.keyOv).length)return;st.keyOv={};render();toast("Teclas custom quitadas")});
  $("#pMode").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;PAINT.mode=b.dataset.v;paintUI()});
  $("#arts").addEventListener("click",e=>{
    const x=e.target.closest(".x");
    if(x){const id=x.dataset.id;if(!confirm(I18N.T("¿Borrar este artisan de tu biblioteca?")))return;myArt=myArt.filter(a=>a.id!==id);store.set("keeblab-artimgs",myArt);
      for(const k in st.keyOv)if(st.keyOv[k].art==="img:"+id)delete st.keyOv[k];if(PAINT.art==="img:"+id)PAINT.art="heart";renderArts();render();return}
    const b=e.target.closest(".art");if(!b)return;PAINT.art=b.dataset.a;PAINT.mode="art";if(!PAINT.on)setPaint(true);paintUI()});
  $("#artBg").addEventListener("input",e=>{const a=artById(PAINT.art);if(!a)return;PAINT.bg[a.id]=e.target.value;
    let n=0;for(const k in st.keyOv)if(st.keyOv[k].art===a.id){st.keyOv[k].cap=e.target.value;n++}if(n)render()});
  $("#artBgX").addEventListener("click",()=>{const a=artById(PAINT.art);if(!a)return;delete PAINT.bg[a.id];for(const k in st.keyOv)if(st.keyOv[k].art===a.id)st.keyOv[k].cap=a.base;$("#artBg").value=a.base;render()});
  $("#artFile").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(f)addArtImage(f)});
  $("#kb").addEventListener("click",e=>{if(!PAINT.on)return;const g=e.target.closest("[data-id]");if(g)paintKey(g.getAttribute("data-id"))});
  const box=$("#three");
  box.addEventListener("pointerdown",e=>{PAINT.down=[e.clientX,e.clientY]});
  box.addEventListener("pointerup",e=>{if(!PAINT.on&&PAINT.down&&K3.ok&&K3.group){const [x0,y0]=PAINT.down;if(Math.hypot(e.clientX-x0,e.clientY-y0)<=5){ // sin pintar: el clic pulsa la tecla
      const r=K3.r.domElement.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(v,K3.cam);
      for(const h of rc.intersectObjects(K3.group.children,true)){let o=h.object;while(o&&!(o.userData&&o.userData.kid))o=o.parent;if(o){const id=o.userData.kid;press3D(id,true);setTimeout(()=>press3D(id,false),120);break}}}}
    if(!PAINT.on||!PAINT.down||!K3.ok)return;const [x0,y0]=PAINT.down;PAINT.down=null;
    if(Math.hypot(e.clientX-x0,e.clientY-y0)>5)return;
    const r=K3.r.domElement.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
    const rc=new THREE.Raycaster();rc.setFromCamera(v,K3.cam);
    for(const h of rc.intersectObjects(K3.group?K3.group.children:[],true)){let o=h.object;while(o&&!o.userData.kid)o=o.parent;if(o){paintKey(o.userData.kid);break}}});
  renderArts();paintUI();
}
function paintUI(){
  setPressed($("#pMode"),PAINT.mode);
  $("#pArtBox").hidden=PAINT.mode!=="art";$("#pColBox").hidden=PAINT.mode!=="color";$("#pEraseHint").hidden=PAINT.mode!=="erase";
  $("#arts").querySelectorAll(".art").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.a===PAINT.art)));
  const a=artById(PAINT.art);$("#artName").textContent=a?a.n:"";
  $("#artBgRow").hidden=!a||!!a.img;if(a&&!a.img)$("#artBg").value=PAINT.bg[a.id]||a.base;
}
function renderArts(){
  const box=$("#arts");box.textContent="";
  const mine=myArt.map(m=>artById("img:"+m.id)).filter(Boolean),small=ARTISANS.filter(a=>!a.vb),wide=ARTISANS.filter(a=>a.vb);
  const head=t=>{const h=document.createElement("div");h.className="agroup";h.textContent=t;box.appendChild(h)};
  const list=[];if(mine.length)list.push("Tuyos",...mine);list.push("1u (cualquier tecla)",...small,"Barra espaciadora, shifts y teclas largas",...wide);
  list.forEach(a=>{if(typeof a==="string")return head(a);const b=document.createElement("div");b.className="art"+(a.vb?" wide"+(a.vb[0]<400?" mid":""):"");b.dataset.a=a.id;b.title=a.n;b.setAttribute("role","button");b.tabIndex=0;b.setAttribute("aria-label",a.n);
    b.innerHTML=artThumb(a);
    if(a.img){const x=document.createElement("button");x.className="x";x.dataset.id=a.id.slice(4);x.textContent="×";x.title="Borrar";b.appendChild(x)}
    b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();b.click()}});
    box.appendChild(b)});
  paintUI();
}
function addArtImage(file){
  if(!file.type.startsWith("image/"))return toast("Eso no parece una imagen");
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const S=192,cv=document.createElement("canvas");cv.width=cv.height=S;const c=cv.getContext("2d");
    const m=Math.min(img.width,img.height);c.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S,S);URL.revokeObjectURL(url);
    const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    myArt.unshift({id,name:(file.name||"Tu artisan").replace(/\.[a-z0-9]+$/i,"").slice(0,30),data:cv.toDataURL("image/png")});
    if(!store.set("keeblab-artimgs",myArt)){myArt.shift();return toast("No queda espacio en el navegador para más imágenes")}
    PAINT.art="img:"+id;PAINT.mode="art";renderArts();if(!PAINT.on)setPaint(true);toast("Artisan añadido: haz clic en una tecla")};
  img.onerror=()=>{URL.revokeObjectURL(url);toast("No se pudo abrir la imagen")};img.src=url;
}
function setPaint(on){PAINT.on=on;$("#paintB").setAttribute("aria-pressed",String(on));$("#paintB").innerHTML=ico("brush")+(on?"Pincel activado (clic para soltarlo)":"Activar pincel");
  $("#paintbox").classList.toggle("on",on);document.body.classList.toggle("painting",on);
  if(on&&st.view==="switches"){st.view="caps";render()}
  if(on)toast("Pincel activado: haz clic en las teclas")}
function paintKey(id){
  if(PAINT.mode==="erase")delete st.keyOv[id];
  else if(PAINT.mode==="art"){const a=artById(PAINT.art);if(!a)return;
    if(a.vb){const k=buildLayout(st.size,st.std==="iso").keys.find(q=>q.id===id);if(k&&!(k.w>=1.75||k.h>=2||k.iso))return toast("Este artisan es para teclas largas: barra espaciadora, shifts, Enter, Retroceso…")}
    st.keyOv[id]={cap:PAINT.bg[a.id]||a.base,leg:"#ffffff",art:a.id}}
  else{const o={cap:$("#pCap").value,leg:$("#pLeg").value};const t=$("#pTxt").value.trim();if(t)o.txt=t.slice(0,12);st.keyOv[id]=o}
  render();
}
/* vista lateral del perfil */
function renderProfPrev(){
  const svg=$("#profPrev");while(svg.firstChild)svg.removeChild(svg.firstChild);
  const P=PROF3[st.profile],k=3.1,base=84,mm=19.05,col=st.theme.alpha,edge=shade(col,-.45);
  ["R1","R2","R3","R4"].forEach((lb,i)=>{const row=i+1,x0=22+i*mm*k*1.18,h=P.h[row],t=Math.tan(P.tl[row]*Math.PI/180);
    const bw=18.2,tb=P.ib*mm,tf=P.fr*mm,tw=bw-tb-tf,xb=x0+tb*k,xf=x0+(bw-tf)*k,hb=h+t*tw/2,hf=h-t*tw/2,dip=P.cyl?0:P.dish;
    const d=`M${x0} ${base}L${xb.toFixed(1)} ${(base-hb*k).toFixed(1)}Q${((xb+xf)/2).toFixed(1)} ${(base-(h-dip*2)*k).toFixed(1)} ${xf.toFixed(1)} ${(base-hf*k).toFixed(1)}L${x0+bw*k} ${base}Z`;
    el("path",{d,fill:col,stroke:"#b993ff","stroke-width":1.4,"stroke-linejoin":"round"},svg);
    txt(svg,x0+bw*k/2,94,lb,8,"#9a93b5","middle",600);
  });
  el("line",{x1:10,y1:base,x2:310,y2:base,stroke:"#3a3452","stroke-width":1},svg);
  txt(svg,8,12,"← fondo",8,"#6f6890");txt(svg,312,12,"usuario →",8,"#6f6890","end");
  $("#profHint").textContent=`${P.d}. Altura en la fila de inicio (R3): ${P.h[3]} mm.`;
}
/* pack desde foto */
const PHOTO={slot:"alpha",img:null,cv:null,cols:{}};
const SLOTS=[["alpha","Alfas"],["alphaLeg","Leyenda alfas"],["mod","Mods"],["modLeg","Leyenda mods"],["accent","Acento"],["accentLeg","Leyenda acento"]];
function initPhoto(){
  $("#pmFile").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(f)loadPhoto(f)});
  document.addEventListener("paste",e=>{if($("#photoModal").hidden)return;const it=[...(e.clipboardData||{}).items||[]].find(i=>i.type.startsWith("image/"));if(it)loadPhoto(it.getAsFile())});
  $("#pmSlots").addEventListener("click",e=>{const b=e.target.closest(".slot");if(!b)return;PHOTO.slot=b.dataset.s;drawSlots()});
  $("#pmCancel").addEventListener("click",closePhoto);
  $("#photoModal").addEventListener("click",e=>{if(e.target.id==="photoModal")closePhoto()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#photoModal").hidden)closePhoto()});
  $("#pmOk").addEventListener("click",()=>{
    const name=$("#pmName").value.trim().slice(0,40);if(!name)return toast("Ponle un nombre al pack");
    const t=Object.assign({},PHOTO.cols);
    const pk={name,theme:t,keyOv:{},accEsc:st.accEsc,accEnter:st.accEnter,accArrows:st.accArrows,spaceColor:st.spaceColor};
    const i=myPacks.findIndex(p=>p.name===name);if(i>=0)myPacks[i]=pk;else myPacks.unshift(pk);
    store.set("keeblab-packs",myPacks);renderThemes();applyPack([name,t,pk]);closePhoto();toast("Pack creado desde la foto");
  });
}
function openPhoto(){PHOTO.cols=Object.assign({},st.theme);PHOTO.slot="alpha";$("#pmName").value="";drawSlots();$("#photoModal").hidden=false;$("#pmFile").focus()}
function closePhoto(){$("#photoModal").hidden=true}
function drawSlots(){
  const c=$("#pmSlots");c.textContent="";
  SLOTS.forEach(([k,n])=>{const b=document.createElement("button");b.className="slot";b.dataset.s=k;b.setAttribute("aria-pressed",String(PHOTO.slot===k));
    const i=document.createElement("i");i.style.background=PHOTO.cols[k];b.appendChild(i);b.appendChild(document.createTextNode(n));c.appendChild(b)});
}
function loadPhoto(file){
  if(!file||!file.type.startsWith("image/"))return toast("Eso no parece una imagen");
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const box=$("#pmImg");box.textContent="";const cv=document.createElement("canvas");
    const sc=Math.min(1,1400/img.width,1400/img.height);cv.width=Math.max(1,Math.round(img.width*sc));cv.height=Math.max(1,Math.round(img.height*sc));
    const c=cv.getContext("2d",{willReadFrequently:true});c.drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
    cv.addEventListener("click",e=>{const r=cv.getBoundingClientRect(),x=Math.round((e.clientX-r.left)/r.width*cv.width),y=Math.round((e.clientY-r.top)/r.height*cv.height);
      const sx=Math.max(0,Math.min(cv.width-1,x-2)),sy=Math.max(0,Math.min(cv.height-1,y-2));const d=c.getImageData(sx,sy,Math.min(5,cv.width-sx),Math.min(5,cv.height-sy)).data;let R=0,G=0,B=0,n=0;for(let i=0;i<d.length;i+=4){R+=d[i];G+=d[i+1];B+=d[i+2];n++}
      PHOTO.cols[PHOTO.slot]="#"+[R,G,B].map(v=>Math.round(v/n).toString(16).padStart(2,"0")).join("");
      const idx=SLOTS.findIndex(s=>s[0]===PHOTO.slot);PHOTO.slot=SLOTS[(idx+1)%SLOTS.length][0];drawSlots()});
    box.appendChild(cv)};
  img.onerror=()=>{URL.revokeObjectURL(url);toast("No se pudo abrir la imagen")};img.src=url;
}
/* builds */
function fillSaved(){const b=store.get("keeblab-builds",[]);$("#saved").innerHTML=`<option value="">— ${b.length?"Elige uno":"Ninguno"} —</option>`+b.map((x,i)=>`<option value="${i}">${String(x.name).replace(/</g,"&lt;")}</option>`).join("")}
function saveBuild(){const b=store.get("keeblab-builds",[]);const name=(st.name||"Sin nombre").trim();const i=b.findIndex(x=>x.name===name);const e={name,state:st};if(i>=0)b[i]=e;else b.push(e);
  if(store.set("keeblab-builds",b)){fillSaved();$("#saved").value=String(i>=0?i:b.length-1);toast(i>=0?"Build actualizado":"Build guardado")}else toast("No se pudo guardar en este navegador")}
function loadBuild(){const v=$("#saved").value;if(v==="")return toast("Elige un build");const b=store.get("keeblab-builds",[])[+v];const s=b&&sanitize(b.state);if(s){st=s;render();toast("Build cargado")}}
function delBuild(){const v=$("#saved").value;if(v==="")return toast("Elige un build");const b=store.get("keeblab-builds",[]);const x=b.splice(+v,1);store.set("keeblab-builds",b);fillSaved();toast(`"${x[0].name}" borrado`)}
/* archivos .keeblab */
function saveFile(){
  const used=new Set(Object.values(st.keyOv).map(v=>v.art).filter(a=>a&&a.startsWith("img:")).map(a=>a.slice(4)));
  const data={app:"KeebLab",version:2,saved:new Date().toISOString(),state:st,artImages:myArt.filter(a=>used.has(a.id)),screenImage:hasScreen()&&st.screen==="img"?SCREEN.img:null};
  const blob=new Blob([JSON.stringify(data)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=((st.name||"teclado").replace(/[^\w\-áéíóúñ ]+/gi,"").trim().replace(/\s+/g,"-")||"teclado")+".keeblab";
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("Archivo guardado");
}
function openFile(f){
  if(f.size>6e6)return toast("Ese archivo es demasiado grande para ser un build");
  const rd=new FileReader();
  rd.onload=()=>{let d;try{d=JSON.parse(rd.result)}catch(e){return toast("No es un archivo de KeebLab válido")}
    if(!d||d.app!=="KeebLab"||!d.state)return toast("No es un archivo de KeebLab válido");
    let s2;try{s2=sanitize(d.state)}catch(e){return toast("El archivo está dañado")}if(!s2)return toast("El archivo está dañado");
    const okImg=x=>typeof x==="string"&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(x)&&x.length<2e6;
    (Array.isArray(d.artImages)?d.artImages:[]).forEach(a=>{if(a&&typeof a.id==="string"&&/^[a-z0-9]{1,14}$/.test(a.id)&&okImg(a.data)&&!myArt.some(m=>m.id===a.id))myArt.unshift({id:a.id,name:String(a.name||"Artisan").slice(0,30),data:a.data})});
    store.set("keeblab-artimgs",myArt);
    if(okImg(d.screenImage)){SCREEN.img=d.screenImage;SCREEN.el=null;store.set("keeblab-screenimg",SCREEN.img)}
    st=s2;renderArts();render();toast(`Build "${st.name}" abierto`)};
  rd.onerror=()=>toast("No se pudo leer el archivo");rd.readAsText(f);
}
/* compartir */
function share(){
  if(Object.values(st.keyOv).some(v=>v.art&&v.art.startsWith("img:"))||(hasScreen()&&st.screen==="img"&&SCREEN.img)){if(!confirm(I18N.T("El enlace no incluye imágenes propias. Exporta un archivo .keeblab para compartirlas. ¿Copiar el enlace igualmente?")))return;}
  try{history.replaceState(history.state,"","#b="+encodeState(st))}catch(e){}
  const url=location.href;
  const done=()=>toast("Enlace copiado");
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(url).then(done,()=>fallbackCopy(url));else fallbackCopy(url);
}
function fallbackCopy(t){const a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();toast(ok?"Enlace copiado":"Copia el enlace de la barra de direcciones")}
/* modo aleatorio con criterio: pack → carcasa que combine → switch acorde → perfil y acentos con pesos realistas */
const POPULAR_SW=new Set(["Keygeek Y2","Keygeek Y2X","Keygeek Blue Cheese V2","Akko Rosewood","Akko V3 Cream Yellow Pro","Akko Cream Yellow Pro V5","Akko Cream Blue Pro V5","Akko V3 Lavender Purple Pro","Akko V3 Creamy Purple Pro","Akko Penguin Silent","Gateron Oil King","Gateron Milky Yellow Pro","Gateron Baby Kangaroo 2.0","Gateron x Sillyworks Type R","Gateron Smoothie","TTC Silent Frozen V2 (Silent Glacier)","TTC Bluish White","Cherry Nixie","Huano Sakura V2","HMX Blue Star","HMX Macchiato V2","Durock Ice King Linear","Durock Ice King Tactile","Outemu Cream Yellow Pro"]); // más vendidos 2026 (kbd.news, datos de tiendas)
const swKey=s=>`${s.brand} ${s.name}`;
const near=(a,b)=>1-Math.min(1,colDist(a,b)*1.6);
const isNeutral=h=>{const [,sa,l]=toHsl(h);return sa<.14||l<.13||l>.9};
function harmony(th,cc){return Math.max(near(cc,th.mod)*.95,near(cc,th.alpha)*.85,near(cc,th.accent)*.7,isNeutral(cc)?.72:0)}
function wpick(L){let t=L.reduce((s2,x)=>s2+Math.max(0,x[1]),0)*Math.random();for(const [v,w] of L){if((t-=Math.max(0,w))<=0)return v}return L[L.length-1][0]}
function randomBuild(){st.plat="mx";setTimeout(()=>{ensureCompat(true);render()},0);
  const R=Math.random,packs=THEMES.concat(GMK,ALI.filter(p=>!/elige tú/i.test(p[0])));
  let pk;for(let i=0;i<8;i++){pk=packs[Math.floor(R()*packs.length)];if(pk[0]!==randomBuild.last)break}randomBuild.last=pk[0];
  const th=pk[1],ex=pk[2]||{};
  let kitTxt="";
  if(R()<.33){ // a veces, un kit real del catálogo en el color que mejor pegue con el pack
    const opts=[];KITS.forEach((k,ki)=>{if(k.price==null||/magn/i.test(k.hs||""))return;k.col.forEach(([cn,hx],ci)=>opts.push([[ki,ci,cn],harmony(th,hx)+R()*.25]))});
    opts.sort((x,y)=>y[1]-x[1]);const [ki,ci,cn]=wpick(opts.slice(0,8)),k=KITS[ki];KITCOL[k.m]=ci;
    Object.assign(st,{size:k.size,material:k.mat,caseColor:"#"+hex6(k.col[ci][1]),floating:false,media:false,wrist:false,sideLight:k.rgb==="side light",rgb:k.rgb!=="none",kit:`${k.b} ${k.m}`,name:`${k.b} ${k.m}`,retail:0,retailKey:""});
    st.look=Object.assign({},DEFAULT.look,{w:"none"},k.look||{});delete st.look.k;if(k.stab.type)st.stab=k.stab.type;st.stabModel="";kitTxt=` · kit ${k.b} ${k.m} (${cn})`}
  else{
    const cc=CASE_COLORS.map(c=>[c,harmony(th,c[1])+R()*.3]).sort((x,y)=>y[1]-x[1]).slice(0,4),[cn,ch]=wpick(cc);
    const light=lum(ch)>.6;
    Object.assign(st,{size:wpick([["60",3],["65",4],["75",4],["tkl",2],["100",.8],["40",.4],["65k",1.2],["75k",1.2],["98s",.8],["tklk",.6]].filter(([z])=>SIZES[z])),caseColor:ch,
      material:wpick([["alu",4],["ecoat",1],["pc",light?1.6:.6],["acr",light?.8:.3],["abs",1.4],["wood",cn==="Nogal"||cn==="Beige retro"?2:.15],["brass",.2]].filter(([m])=>MATERIALS[m])),kit:"",stabModel:"",retail:0,retailKey:"",floating:R()<.12,media:false,wrist:R()<.15});
    st.look=Object.assign({},DEFAULT.look);st.name="Build aleatoria"}
  st.keyOv={};applyPack.ov=null;
  { // switch: los populares y comprobados salen más; si el tallo combina con el pack, todavía más
    const sws=BASE_SW.filter(x=>!["HE","AO","EC"].includes(x.type)&&!isOptical(x)&&!/de serie/i.test(x.name)&&x.eur);
    const w=sws.map(x=>[x,1+(POPULAR_SW.has(swKey(x))?2.2:0)+(x.v?.6:0)+2*Math.max(near(x.stem,th.accent),near(x.stem,th.alpha)*.6)]);
    st.sw=Object.assign({},wpick(w))}
  applyPack.kana&&(st.kana="off");
  const prof=ex.profile||wpick([["cherry",5],["oem",1.6],["sa",.9],["mt3",.6],["kat",.5],["xda",.8],["osa",.5],["ksa",.3],["mda",.3],["dsa",.3]].filter(([x])=>PROFILES[x]));
  Object.assign(st,{accEsc:R()<.35,accEnter:R()<.25,accArrows:R()<.3,spaceColor:wpick([["alpha",6],["mod",2],["accent",1]]),rgb:st.kit?st.rgb:R()<.45});
  if(!ex.capMat)st.capMat=wpick([["PBT",8],["ABS",1.2]]);
  applyPack(pk);if(!ex.profile)st.profile=prof;
  render();toast(`${SIZES[st.size].l} · ${pk[0]} · ${swKey(st.sw)}${kitTxt}`);
}
/* exportar */
// parte un texto en líneas que quepan en maxW (como mucho n líneas; la última acaba en … si sobra)
function wrapLines(c,t,maxW,n){const w=String(t).replace(/ (€|gf\b|mm\b)/g,"\u00a0$1").split(" "),L=[];let cur="";
  for(const x of w){const tr=cur?cur+" "+x:x;if(c.measureText(tr).width<=maxW||!cur)cur=tr;else{L.push(cur);cur=x}}
  if(cur)L.push(cur);if(L.length>n){L.length=n;let l=L[n-1];while(l.length>1&&c.measureText(l+"…").width>maxW)l=l.slice(0,-1);L[n-1]=l.trimEnd()+"…"}
  return L}
// el SVG que se pasa a imagen no ve las fuentes de la página: se le incrustan (en base64) para que el PNG salga con la misma letra
function exportFontCSS(){
  if(!exportFontCSS.p)exportFontCSS.p=(async()=>{const css=(document.getElementById("fontcss")||{}).textContent||"";
    const urls=[...new Set([...css.matchAll(/url\(([^)]+)\)/g)].map(m=>m[1].replace(/["']/g,"")).filter(u=>!u.startsWith("data:")))];
    let out=css;for(const u of urls){try{const b=await (await fetch(u)).blob();
      const d=await new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=ko;r.readAsDataURL(b)});out=out.split(u).join(d)}catch(e){}}
    return out})().catch(()=>"");
  return exportFontCSS.p}
function exportPNG(){
  if(st.mode==="3d"&&K3.ok)return export3D();
  const kb=$("#kb"),vb=kb.viewBox.baseVal,n=keyCount(buildLayout(st.size,st.std==="iso").keys);
  const W=Math.max(vb.width+120,1100),header=86,lh=26,items=specItems(n).map(([k,v,c])=>[I18N.T(k),I18N.T(v),c]),cols=3,cw=(W-120)/cols;
  // valores largos (precio, sensación…) en varias líneas en vez de montarse sobre la columna de al lado
  const mc=document.createElement("canvas").getContext("2d");mc.font=`600 16px ${FONT}`;
  const wr=items.map(([,v,c])=>wrapLines(mc,v,cw-28-(c?18:0),3)),rowH=[];
  wr.forEach((l,i)=>{const r=Math.floor(i/cols);rowH[r]=Math.max(rowH[r]||0,30+l.length*21)});
  const rowY=rowH.reduce((a,h)=>(a.push(a[a.length-1]+h),a),[0]),footer=40+rowY[rowY.length-1];
  const H=vb.height+header+footer+30;
  const [,c1,c2]=BGS[st.bg],dark=lum(c1)<.5,fg=dark?"#f2f2f4":"#18181a",mut=dark?"#a3a5ad":"#5d5d63";
  const out=document.createElementNS(NS,"svg");out.setAttribute("xmlns",NS);out.setAttribute("width",W);out.setAttribute("height",H);out.setAttribute("viewBox",`0 0 ${W} ${H}`);
  const d=el("defs",{},out);lg(d,"exBg",[[0,c1,1],[1,c2,1]]);
  el("rect",{x:0,y:0,width:W,height:H,fill:"url(#exBg)"},out);
  txt(out,60,56,st.name||I18N.T("Mi teclado"),30,fg,"start",700).setAttribute("font-family","'Bricolage Grotesque',"+FONT);
  txt(out,W-60,56,"KeebLab",14,mut,"end",600);
  const g=el("g",{transform:`translate(${(W-vb.width)/2-vb.x},${header+10-vb.y})`},out);
  for(const ch of kb.childNodes)g.appendChild(ch.cloneNode(true));
  const y0=header+vb.height+40;
  items.forEach(([k,v,c],i)=>{const x=60+(i%cols)*cw,y=y0+rowY[Math.floor(i/cols)];
    txt(out,x,y,k.toUpperCase(),11,mut,"start",600).setAttribute("letter-spacing","1.2");
    let tx=x;if(c){el("circle",{cx:x+6,cy:y+lh-11,r:6,fill:c,stroke:mut,"stroke-width":.5},out);tx=x+18}
    wr[i].forEach((l,j)=>txt(out,tx,y+lh-6+j*21,l,16,fg,"start",600));});
  exportFontCSS().then(fc=>{if(fc){const stl=document.createElementNS(NS,"style");stl.textContent=fc;d.appendChild(stl)}
  const s=new XMLSerializer().serializeToString(out);
  const img=new Image();
  img.onload=()=>{const sc=2,cv=document.createElement("canvas");cv.width=W*sc;cv.height=H*sc;const cx=cv.getContext("2d");cx.scale(sc,sc);cx.drawImage(img,0,0);
    cv.toBlob(b=>{if(!b)return toast("No se pudo generar la imagen");const a=document.createElement("a");a.href=URL.createObjectURL(b);
      a.download=((st.name||"teclado").replace(/[^\w\-áéíóúñ ]+/gi,"").trim().replace(/\s+/g,"-")||"teclado")+".png";
      document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("PNG exportado")},"image/png")};
  img.onerror=()=>toast("No se pudo generar la imagen");
  img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);});
}

/* ============ modo 3D ============ */
const K3={ok:false,tried:false,auto:false,raf:0,pending:false,group:null,cam:null,ctl:null,r:null,scene:null,anim:null};
function ensureTHREE(){ // three.js y sus extras: en la versión de un solo archivo van incrustados como texto; en la de varios archivos se descargan aparte. Solo se compilan al abrir el 3D (o con la página libre)
  if(window.THREE&&THREE.OrbitControls)return true;const src=document.getElementById("vendor3d");if(!src)return !!window.THREE;
  if(src.dataset.src){
    if(!ensureTHREE.p)ensureTHREE.p=new Promise((ok,ko)=>{const sc=document.createElement("script");sc.src=src.dataset.src;sc.async=true;sc.onload=ok;sc.onerror=ko;document.head.appendChild(sc)})
      .then(()=>{src.remove();$("#three").classList.remove("loading");if(st.mode==="3d"&&!K3.ok){K3.tried=false;render()}},
        ()=>{ensureTHREE.p=null;$("#three").classList.remove("loading");document.querySelectorAll("script[src='"+src.dataset.src+"']").forEach(x=>x.remove());
          if(st.mode==="3d"){toast("No se pudo descargar el 3D (¿sin conexión?): sigo en 2D");st.mode="2d";K3.tried=false;render()}});
    return false}
  const sc=document.createElement("script");sc.textContent=src.textContent;src.remove();document.head.appendChild(sc);return !!window.THREE}
if(document.getElementById("vendor3d")){const pre=()=>{try{ensureTHREE()}catch(e){}};
  const idle=()=>window.requestIdleCallback?requestIdleCallback(pre,{timeout:6000}):setTimeout(pre,2500); // después de cargar la página: no le quita ancho de banda ni CPU al primer pintado
  if(document.readyState==="complete")idle();else addEventListener("load",idle,{once:true})}
/* estudio de fotografía para los reflejos: sala oscura con una ventana grande encima, tiras laterales y un contraluz.
   Es lo que dibuja los brillos alargados en los chaflanes, la rueda y las keycaps, como en las fotos de producto */
function studioEnv(){const sc=new THREE.Scene(),room=new THREE.Mesh(new THREE.BoxGeometry(30,16,30),new THREE.MeshBasicMaterial({color:0x2b2b31,side:THREE.BackSide}));room.position.y=6;sc.add(room);
  const panel=(w,h,col,k,pos,look)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(...pos);m.lookAt(...look);sc.add(m)};
  panel(12,8,0xffffff,5.5,[0,13.5,1],[0,0,0]);        // ventana grande encima (luz principal)
  panel(2.2,11,0xfff4e8,4,[-13,6,4],[0,2,0]);           // tira izquierda, un poco cálida
  panel(2.2,11,0xe9f0ff,3,[13,5,-3],[0,2,0]);           // tira derecha, fría
  panel(14,1.6,0xffffff,4.5,[0,4,-14],[0,2,0]);         // contraluz trasero: perfila el canto de las keycaps
  panel(18,5,0xffffff,1.7,[0,2.2,14],[0,1.5,0]);         // relleno frontal bajo: las paredes que miran a cámara no se quedan negras
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshBasicMaterial({color:0x5a5a62}));fl.rotation.x=-Math.PI/2;fl.position.y=-1.9;sc.add(fl); // mesa: rebote suave desde abajo
  return sc}
function init3D(){
  K3.tried=true;let r;
  if(!ensureTHREE()&&ensureTHREE.p){K3.tried=false;$("#three").classList.add("loading");return} // se está descargando: al llegar se vuelve a llamar
  try{
    if(typeof THREE==="undefined")throw new Error("sin three");
    THREE.ColorManagement.legacyMode=false;
    const box=$("#three");
    r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:"high-performance"});
    r.debug.checkShaderErrors=/[?&]debug\b/.test(location.search); // comprobar shaders obliga a compilar de forma síncrona: solo al depurar
    r.setPixelRatio(1);
    r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.98;
    r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
    box.insertBefore(r.domElement,box.firstChild);
    const scene=new THREE.Scene();
    const pm=new THREE.PMREMGenerator(r);scene.environment=pm.fromScene(studioEnv(),.03).texture;
    const cam=new THREE.PerspectiveCamera(32,1,.1,400);
    const ctl=new THREE.OrbitControls(cam,r.domElement);
    ctl.enableDamping=true;ctl.maxPolarAngle=Math.PI*.485; // la cámara no baja por debajo de la mesa
    ctl.dampingFactor=.08;ctl.autoRotateSpeed=1.4;ctl.minDistance=4;ctl.maxDistance=120;
    scene.add(new THREE.HemisphereLight(0xf6f6ff,0x2c2a30,.28));
    const sun=new THREE.DirectionalLight(0xfff6ee,.95);sun.position.set(-8,22,14);sun.castShadow=true;
    { // móviles y equipos con poca memoria: mapa de sombras de 2048 (48 MB menos de GPU)
     const n=Math.min(LOWMEM?2048:4096,r.capabilities.maxTextureSize||4096);sun.shadow.mapSize.set(n,n)}Object.assign(sun.shadow.camera,{left:-20,right:20,top:14,bottom:-14,near:1,far:70});sun.shadow.bias=-.00025;sun.shadow.normalBias=.012;sun.shadow.radius=4;
    scene.add(sun);
    const fill=new THREE.DirectionalLight(0xf0f2ff,.22);fill.position.set(12,8,-10);scene.add(fill);
    const rim=new THREE.DirectionalLight(0xffffff,.2);
    const front=new THREE.DirectionalLight(0xffffff,.3);front.position.set(0,3,20);scene.add(front); // luz baja frontal: que el frontal no quede negro
    rim.position.set(0,6,-18);scene.add(rim); // contraluz: separa el canto de las teclas y la carcasa del fondo
    K3.sun=sun;
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.32}));
    floor.rotation.x=-Math.PI/2;floor.position.y=-.002;floor.receiveShadow=true;scene.add(floor);K3.floor=floor;
    Object.assign(K3,{r,scene,cam,ctl,ok:true});updateDesk.kind=null;updateDesk();
    // solo se desactiva el auto-encuadre si el usuario mueve de verdad la cámara (un clic suelto no cuenta)
    ctl.addEventListener("start",()=>{K3.anim=null;K3.drag=true;$("#hint3d").style.opacity="0"});
    ctl.addEventListener("end",()=>{K3.drag=false;clearTimeout(K3.hiT);K3.hiT=setTimeout(restoreRes,250)});
    ctl.addEventListener("change",()=>{K3.dirty=true;if(K3.drag)K3.autoFrame=false});
    K3.view="iso";K3.autoFrame=true;
    new ResizeObserver(resize3D).observe(box);
  }catch(e){
    if(r){r.domElement.remove();r.dispose()}
    K3.ok=false;K3.tried=false;toast("Tu navegador no soporta WebGL: sigo en 2D");st.mode="2d";setTimeout(render,0)}
}
function camKeep(){ // guarda dirección y zoom relativo del usuario para conservarlos al cambiar de tamaño
  if(!K3.box)return null;const t=K3.ctl.target.clone(),off=K3.cam.position.clone().sub(t),dir=off.clone().normalize();
  return{t,dir,k:off.length()/fitDist(dir,t)}}
function camRestore(kp,anim){const t=camTarget(),p=t.clone().addScaledVector(kp.dir,Math.max(.2,kp.k)*fitDist(kp.dir,t));
  if(anim){K3.anim={t:0,s:performance.now(),p0:K3.cam.position.clone(),p1:p,t0:K3.ctl.target.clone(),t1:t}}
  else{K3.anim=null;K3.cam.position.copy(p);K3.ctl.target.copy(t);K3.ctl.update()}K3.dirty=true}
function resize3D(){if(!K3.ok)return;const b=$("#three"),w=b.clientWidth,h=b.clientHeight;if(!w||!h)return;
  if(K3.lw===w&&K3.lh===h)return;K3.lw=w;K3.lh=h;
  const kp=!K3.autoFrame&&K3.dims?camKeep():null;
  // nitidez: hasta 2x (o supermuestreo en pantallas de 1x) con tope de ~9 Mpx para que vaya fluido también en 4K
  {const dpr=window.devicePixelRatio||1;let pr=Math.min(2.5,Math.max(1.75,dpr*1.25));pr=Math.min(pr,Math.sqrt(14e6/(w*h)));if(LOWMEM)pr=Math.min(pr,2);K3.basePR=Math.max(1,pr);K3.lowRes=false;K3.r.setPixelRatio(K3.basePR)}
  K3.r.setSize(w,h,false);K3.cam.aspect=w/h;K3.cam.updateProjectionMatrix();
  if(K3.autoFrame&&K3.dims){K3.anim=null;K3.cam.position.copy(camPos(K3.view));K3.ctl.target.copy(camTarget());K3.ctl.update()}
  else if(kp)camRestore(kp,false);
  K3.dirty=true}
function loop3D(){ // solo dibuja cuando algo cambia (cámara, animación, giro auto o escena nueva)
  K3.raf=requestAnimationFrame(loop3D);
  let need=K3.dirty;
  if(K3.anim){const a=K3.anim;a.t=Math.min(1,(performance.now()-a.s)/(RM.matches?1:(a.dur||1050)));const e=a.dur?EASE.inOutCubic(a.t)*.35+EASE.outExpo(a.t)*.65:EASE.outExpo(a.t);
    K3.cam.position.lerpVectors(a.p0,a.p1,e);K3.ctl.target.lerpVectors(a.t0,a.t1,e);if(a.t>=1)K3.anim=null;need=true}
  if(stepAsm())need=true;
  if(stepPress())need=true;
  if(K3.drop){const D=K3.drop,now=performance.now();let done=true;
    for(const q of D.L){const t=Math.min(1,Math.max(0,(now-D.s-q.d)/560));if(t<1)done=false;q.o.position.y=q.y+.7*(1-EASE.outBack(t,.9))}
    if(done){K3.drop=null;K3.r.shadowMap.needsUpdate=true}need=true}
  if(K3.ctl.update())need=true;
  if(need){K3.dirty=false;K3.r.render(K3.scene,K3.cam);adaptRes();emptyTrash()}
  else K3.lastF=0;
}
function adaptRes(){ // mide el ritmo real de fotogramas mientras hay movimiento
  const now=performance.now();if(!K3.lastF){K3.lastF=now;return}const dt=now-K3.lastF;K3.lastF=now;if(dt>250)return;
  K3.ft=K3.ft?K3.ft*.85+dt*.15:dt;
  if(!K3.lowRes&&K3.ft>30&&K3.basePR>1.05&&(K3.drag||K3.anim||K3.asm)){K3.lowRes=true;K3.r.setPixelRatio(Math.max(1,K3.basePR*.6));K3.dirty=true}
  clearTimeout(K3.hiT);K3.hiT=setTimeout(restoreRes,300)}
function restoreRes(){if(K3.lowRes&&!K3.drag){K3.lowRes=false;K3.ft=0;K3.r.setPixelRatio(K3.basePR);K3.r.shadowMap.needsUpdate=true;K3.dirty=true}}
function emptyTrash(){if(K3.trash&&K3.trash.length){const t=K3.trash;K3.trash=[];t.forEach(dispose3D);const u=K3.legUsed||new Set();LEGC.forEach((tx,k)=>{if(!u.has(k))tx.dispose()})}}
function stop3D(){clearTimeout(K3.pending);K3.pending=0;emptyTrash();if(K3.raf){cancelAnimationFrame(K3.raf);K3.raf=0}}
function schedule3D(){
  if(st.mode!=="3d")return;
  if(!K3.tried)init3D();if(!K3.ok)return;
  if(!K3.raf)loop3D();
  clearTimeout(K3.pending); // agrupa cambios seguidos (p.ej. arrastrar un selector de color)
  K3.pending=setTimeout(()=>{K3.pending=0;resize3D();K3.cmp?buildCompare():build3D()},K3.group?70:0);
}
// encuadre por esfera envolvente: cabe entero en cualquier proporción de pantalla y desde cualquier ángulo
const VIEWS={front:[0,.36,1],side:[1,.32,0],top:[0,1,.002],iso:[-.62,.55,.72],back:[0,.35,-1]};
function camTarget(){return K3.box?K3.box.getCenter(new THREE.Vector3()):new THREE.Vector3(0,.7,0)}
function camPos(view){return camTarget().addScaledVector(new THREE.Vector3(...(VIEWS[view]||VIEWS.iso)).normalize(),fitDist(new THREE.Vector3(...(VIEWS[view]||VIEWS.iso)).normalize(),camTarget()))}
function fitDist(dir,t){ // ajuste exacto con perspectiva: todas las esquinas de la caja del modelo dentro del 93% de la imagen (la caja sobresale de la silueta real)
  const box=K3.box||new THREE.Box3(new THREE.Vector3(-8,0,-3.3),new THREE.Vector3(8,1.5,3.3));
  const c=K3.cam.clone(),pts=[];
  for(const x of[box.min.x,box.max.x])for(const y of[box.min.y,box.max.y])for(const z of[box.min.z,box.max.z])pts.push(new THREE.Vector3(x,y,z));
  let d=box.getSize(new THREE.Vector3()).length()*1.2;
  for(let it=0;it<10;it++){c.position.copy(t).addScaledVector(dir,d);c.up.set(0,1,0);c.lookAt(t);c.updateMatrixWorld(true);
    let mx=0;for(const q of pts){const v=q.clone().project(c);mx=Math.max(mx,Math.abs(v.x),Math.abs(v.y))}
    const r=mx/.93;if(Math.abs(r-1)<.004)break;d*=1+(r-1)*.85}
  return d;
}
function camTo(view){if(!K3.ok)return;K3.view=view;const cs=$("#camSel");if(cs&&cs.value!==view&&VIEWS[view])cs.value=view;K3.autoFrame=true;K3.anim={t:0,s:performance.now(),p0:K3.cam.position.clone(),p1:camPos(view),t0:K3.ctl.target.clone(),t1:camTarget()};K3.dirty=true}
function dispose3D(o){o.traverse(m=>{if(m.geometry&&!m.geometry.userData.keep)m.geometry.dispose();const ms=Array.isArray(m.material)?m.material:(m.material?[m.material]:[]);ms.forEach(x=>{for(const t of[x.map,x.emissiveMap,x.alphaMap])if(t&&!(t.userData&&t.userData.keep))t.dispose();x.dispose()})})}
function rrShape(w,d,r){const s=new THREE.Shape(),x=-w/2,y=-d/2;r=Math.min(r,w/2,d/2);
  s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);
  s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function isoShape(g,r){ // forma de la L invertida centrada en su caja 1.5 x 2 (y hacia arriba = fondo del teclado)
  const pts=[[0,0],[1.5,0],[1.5,2],[.25,2],[.25,1],[0,1]].map(([a,b])=>[a,b]);
  // contracción simple para el hueco entre teclas
  const p=[[g,g],[1.5-g,g],[1.5-g,2-g],[.25+g,2-g],[.25+g,1-g],[g,1-g]].map(([a,b])=>new THREE.Vector2(a-.75,1-b));
  const s=new THREE.Shape();
  const n=p.length;
  for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n];
    const v1=a.clone().sub(b).normalize().multiplyScalar(r),v2=c.clone().sub(b).normalize().multiplyScalar(r);
    const s1=b.clone().add(v1),s2=b.clone().add(v2);
    if(i===0)s.moveTo(s1.x,s1.y);else s.lineTo(s1.x,s1.y);
    s.quadraticCurveTo(b.x,b.y,s2.x,s2.y);}
  s.closePath();return s;
}
function wedge(geo,hBase,zFront,tanA){const p=geo.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<=0)continue;p.setY(i,y+(y/hBase)*(zFront-p.getZ(i))*tanA)}p.needsUpdate=true;geo.computeVertexNormals()}
function roundPoly(poly,r,m,ne){
  const n=poly.length,P=poly.map(q=>new THREE.Vector2(q[0],q[1])),C=[],out=[];
  for(let i=0;i<n;i++){const A=P[(i+n-1)%n],V=P[i],B=P[(i+1)%n],ra=Math.min(r,A.distanceTo(V)/2-1e-4,B.distanceTo(V)/2-1e-4);
    C.push([V.clone().add(A.clone().sub(V).normalize().multiplyScalar(ra)),V,V.clone().add(B.clone().sub(V).normalize().multiplyScalar(ra))])}
  for(let i=0;i<n;i++){const [p1,V,p2]=C[i];
    for(let j=0;j<=m;j++){const t=j/m,a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t;out.push([a*p1.x+b*V.x+c*p2.x,a*p1.y+b*V.y+c*p2.y])}
    const q=C[(i+1)%n][0];for(let j=1;j<=ne;j++){const t=j/(ne+1);out.push([p2.x+(q.x-p2.x)*t,p2.y+(q.y-p2.y)*t])}}
  return out;
}
const rectPoly=(w,d,cz=0)=>[[w/2,-d/2+cz],[w/2,d/2+cz],[-w/2,d/2+cz],[-w/2,-d/2+cz]];
// niveles de la pared de la keycap (de abajo arriba): más niveles = canto superior redondeado y suave
const CAP_FX=[0,.25,.5,.68,.83,.91,.95,.985,1],CAP_FY=[0,.28,.56,.74,.87,.935,.97,.993,1],CAP_AO=[.38,.56,.74,.85,.93,.97,1,1,1];
// malla de keycap: paredes desde la base hasta la cara superior + cara superior con dish (cilíndrico o esférico)
function buildCap(bot,top,c,H,tilt,dish,cyl){
  const N=bot.length,pos=[],uv=[],idx=[];
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;top.forEach(([x,z])=>{x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)});
  const hw=(x1-x0)/2,xc=(x0+x1)/2,tt=Math.tan(tilt);
  const dishAt=(x,s)=>cyl?dish*Math.max(0,1-Math.pow((x-xc)/hw,2)):dish*(1-s*s);
  const yTop=(x,z,s)=>H+tt*(c[1]-z)-dishAt(x,s);
  const UV=(x,z)=>[(x-x0)/(x1-x0),1-(z-z0)/(z1-z0)];
  const FX=CAP_FX,FY=CAP_FY,AO=CAP_AO,ty=top.map(([x,z])=>yTop(x,z,1)),col=[];
  for(let j=0;j<FX.length;j++)for(let i=0;i<N;i++){const [bx,bz]=bot[i],[tx,tz]=top[i];pos.push(bx+(tx-bx)*FX[j],ty[i]*FY[j],bz+(tz-bz)*FX[j]);uv.push(0,0);col.push(AO[j],AO[j],AO[j])}
  for(let j=0;j<FX.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,u=(j+1)*N+i,v=(j+1)*N+(i+1)%N;idx.push(a,u,b,b,u,v)}
  const wallN=idx.length,base=pos.length/3,S=[1,.95,.88,.79,.68,.57,.46,.35,.25,.16,.08,.03];
  for(const sc of S)for(let i=0;i<N;i++){const x=c[0]+(top[i][0]-c[0])*sc,z=c[1]+(top[i][1]-c[1])*sc;pos.push(x,yTop(x,z,sc),z);uv.push(...UV(x,z));const a=sc>.95?.97:1;col.push(a,a,a)}
  const ci=pos.length/3;pos.push(c[0],yTop(c[0],c[1],0),c[1]);uv.push(...UV(c[0],c[1]));col.push(1,1,1);
  for(let r=0;r<S.length-1;r++)for(let i=0;i<N;i++){const o=base+r*N+i,o2=base+r*N+(i+1)%N,n=base+(r+1)*N+i,n2=base+(r+1)*N+(i+1)%N;idx.push(o,n,o2,o2,n,n2)}
  const lr=base+(S.length-1)*N;for(let i=0;i<N;i++)idx.push(lr+i,ci,lr+(i+1)%N);
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);
  g.addGroup(0,wallN,1);g.addGroup(wallN,idx.length-wallN,0);g.computeVertexNormals();
  return{geo:g,topY:yTop(c[0],c[1],0),topW:x1-x0,topD:z1-z0,c};
}
function capGeo(k,row){
  const P=PROF3[st.profile]||PROF3.cherry,g=.025,mm=1/19.05;
  const H=P.h[row]*mm,tilt=P.tl[row]*Math.PI/180,dish=P.dish*mm,ne=Math.max(3,Math.round((k.iso?2:Math.max(k.w,k.h))*5));
  let bot,top,c,isoTopD=0;
  if(k.iso){
    const L=(gx,gb,gf)=>[[-.75+gx,-1+gb],[.75-gx,-1+gb],[.75-gx,1-gf],[-.5+gx,1-gf],[-.5+gx,-gf],[-.75+gx,-gf]];
    bot=roundPoly(L(g,g,g),P.rb,8,ne);top=roundPoly(L(g+P.ix,g+P.ib,g+P.fr),P.rt,8,ne);c=[.12,-.3];isoTopD=1-2*g-P.ib-P.fr;
  }else{
    const R2=(ix,ib,fr)=>[[k.w/2-ix,-k.h/2+ib],[k.w/2-ix,k.h/2-fr],[-k.w/2+ix,k.h/2-fr],[-k.w/2+ix,-k.h/2+ib]];
    bot=roundPoly(R2(g,g,g),P.rb,8,ne);top=roundPoly(R2(g+P.ix,g+P.ib,g+P.fr),P.rt,8,ne);c=[0,(P.ib-P.fr)/2];
  }
  const cg=buildCap(bot,top,c,H,tilt,dish,P.cyl&&!k.iso&&k.h<2);cg.isoTopD=isoTopD;cg.tilt=tilt;cg.dishD=dish;cg.cyl=P.cyl&&!k.iso&&k.h<2;
  { // geometría de la cara frontal (para las leyendas impresas en el frontal)
    const zb=(k.iso?1:k.h/2)-g,zt=zb-P.fr,yt=H+Math.tan(tilt)*(c[1]-zt)-((P.cyl&&!k.iso&&k.h<2)?dish:0);
    const wb=(k.iso?1.25:k.w)-2*g,wt=wb-2*P.ix;cg.front={xc:k.iso?.125:0,zb,zt,yt,w:(wb+wt)/2,wb,wt}}
  return cg;
}
/* artisans en 3D: resina esculpida encima de la keycap.
   - cada capa rellena sale de la superficie de la tecla (nada flota) y las de encima sobresalen un poco más
   - los trazos (bigotes, nervios de alas, bocas) son cordones redondos que siguen el dibujo
   - los brillos semitransparentes se pintan encima como barniz
   - todo sigue la inclinación de la fila (perfiles esculpidos) y el hueco del dish */
const ART3=new Map();
function artShapes(a){
  if(ART3.has(a.id))return ART3.get(a.id);
  const ld=new THREE.SVGLoader(),ctx=document.createElement("canvas").getContext("2d");
  const out=a.L.map(([d,c,o])=>{
    let kind=!/Z/i.test(d)?"stroke":o?"gloss":"fill";
    if(kind==="fill"&&c.toLowerCase()===String(a.base).toLowerCase())kind="inlay";
    const data=ld.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}" fill-rule="evenodd"/></svg>`);
    const p2=new Path2D(d),pts=[];data.paths.forEach(q=>q.subPaths.forEach(sp=>pts.push(sp.getPoints(24))));
    const inside=(x,y)=>ctx.isPointInPath(p2,x,y,"evenodd");
    return{kind,c,d,o:o||1,shapes:kind==="stroke"?null:data.paths.flatMap(q=>THREE.SVGLoader.createShapes(q)),pts,inside}});
  ART3.set(a.id,out);return out;
}
// campo de alturas por capa: distancia al borde -> perfil redondeado (como masilla/resina modelada), se cachea por artisan
function inflateField(ly,vw,vh){
  if(ly.field)return ly.field;
  const s=3,W=Math.ceil(vw*s)+2,H=Math.ceil(vh*s)+2,cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d");
  c.translate(1,1);c.scale(s,s);c.fill(new Path2D(ly.d),"evenodd");const px=c.getImageData(0,0,W,H).data,D=new Float32Array(W*H),INF=1e9;
  for(let i=0;i<W*H;i++)D[i]=px[i*4+3]>127?INF:0;
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?0:D[y*W+x];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!D[i])continue;D[i]=Math.min(D[i],at(x-1,y)+1,at(x,y-1)+1,at(x-1,y-1)+1.414,at(x+1,y-1)+1.414)}
  for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const i=y*W+x;if(!D[i])continue;D[i]=Math.min(D[i],at(x+1,y)+1,at(x,y+1)+1,at(x+1,y+1)+1.414,at(x-1,y+1)+1.414)}
  let dm=0;for(let i=0;i<W*H;i++)dm=Math.max(dm,D[i]);const cap=Math.max(1.5,Math.min(dm/s,vw>200?7:9)); // radio de la "almohada" en unidades del dibujo
  const f=(x,y)=>{const X=x*s+1,Y=y*s+1,x0=Math.floor(X),y0=Math.floor(Y),tx=X-x0,ty=Y-y0;
    const d=((at(x0,y0)*(1-tx)+at(x0+1,y0)*tx)*(1-ty)+(at(x0,y0+1)*(1-tx)+at(x0+1,y0+1)*tx)*ty)/s;if(d<=0)return -1;const t=Math.min(1,d/cap);return Math.sqrt(1-(1-t)*(1-t))};
  return(ly.field={f,cap})}
function inflateGeo(ly,vw,vh){
  if(ly.igeo)return ly.igeo;const F=inflateField(ly,vw,vh),g=vw>200?1.6:1.1,nx=Math.ceil(vw/g)+1,ny=Math.ceil(vh/g)+1,pos=[],idx=[],map=new Int32Array(nx*ny).fill(-1);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*g,y=j*g,h=F.f(x,y);if(h<0)continue;map[j*nx+i]=pos.length/3;pos.push(x,h,y)}
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=map[j*nx+i],b=map[j*nx+i+1],c2=map[(j+1)*nx+i],d=map[(j+1)*nx+i+1];if(a<0||b<0||c2<0||d<0)continue;idx.push(a,c2,b,b,c2,d)}
  const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
  return(ly.igeo=geo)}
function addArt3D(mesh,a,cg,inside){
  const [vw,vh]=a.vb||[100,100],rot=!!a.vb&&cg.topD>cg.topW*1.2,TW=rot?cg.topD:cg.topW,TD=rot?cg.topW:cg.topD,sc=Math.min(TW/vw,TD/vh)*(inside?.86:.94),L=artShapes(a);
  const G0=new THREE.Group();G0.position.set(cg.c[0],inside?cg.topY*.42:cg.topY,cg.c[1]);G0.rotation.x=inside?0:(cg.tilt||0);mesh.add(G0); // dentro: la figura queda encapsulada a media altura
  const G=new THREE.Group();if(rot)G.rotation.y=Math.PI/2;G0.add(G);
  const dishD=inside?0:(cg.dishD||0),hw=TW/2,hd=TD/2;
  const capAt=(x,y)=>{const lx=(x-vw/2)*sc/hw,lz=(y-vh/2)*sc/hd;return dishD*Math.min(1,cg.cyl?lx*lx:lx*lx+lz*lz)}; // altura de la cara de la tecla bajo el punto
  const base=inside?(a.vb?.07:.09):dishD+(a.vb?.055:.075),step=a.vb?.01:.013,tops=[];
  const resin=(c,extra)=>new THREE.MeshPhysicalMaterial(Object.assign({color:new THREE.Color(c),roughness:.22,clearcoat:1,clearcoatRoughness:.06,sheen:.3,sheenRoughness:.4,sheenColor:new THREE.Color(shade(c,.35)),ior:1.5,specularIntensity:.9,envMapIntensity:.85},extra||{}));
  const puff=[]; // altura extra del abombado de cada capa (en unidades del mundo)
  const hAt=(x,y,upto)=>{let h=null;for(let j=0;j<upto;j++)if(L[j].kind==="fill"&&L[j].inside(x,y)){const ff=L[j].field,e=ff?Math.max(0,ff.f(x,y))*puff[j]:0;h=Math.max(h??-1,tops[j]+e)}return h};
  let nFill=0;
  L.forEach((ly,i)=>{
    if(ly.kind==="fill"){
      let hTop=base+step*nFill++;const hBot=-.012;
      { // si va encima de otra pieza abombada, se apoya sobre su relieve (no queda hundida dentro)
        let sup0=-1;ly.pts.forEach(pp=>pp.forEach((q,qi)=>{if(qi%3)return;const h=hAt(q.x,q.y,i);if(h!=null)sup0=Math.max(sup0,h)}));
        if(sup0>0)hTop=Math.max(hTop,sup0+.006)}
      tops[i]=hTop;
      const bt=(nFill===1?.014:.009)/sc,bs=(nFill===1?.009:.005)/sc,depth=Math.max(.01,(hTop-hBot)/sc-2*bt);
      const geo=new THREE.ExtrudeGeometry(ly.shapes,{depth,bevelEnabled:true,bevelThickness:bt,bevelSize:bs,bevelSegments:8,curveSegments:32}); // canto muy redondeado: parece resina pulida
      geo.rotateX(Math.PI/2);geo.scale(sc,sc,sc);geo.translate(-vw/2*sc,hTop-bt*sc,-vh/2*sc);geo.computeVertexNormals();
      const mat=resin(ly.c),m=new THREE.Mesh(geo,mat);m.castShadow=!inside;m.receiveShadow=true;m.renderOrder=2;G.add(m);
      { // encima, el abombado: la pieza deja de ser un recorte plano y queda redondeada como una figura modelada
        const F=inflateField(ly,vw,vh),hm=Math.min(a.vb?.03:.045,F.cap*sc*.85);puff[i]=hm;
        const ig=inflateGeo(ly,vw,vh).clone();ig.scale(sc,hm,sc);ig.translate(-vw/2*sc,hTop+.0015,-vh/2*sc);ig.computeVertexNormals();
        const pm=new THREE.Mesh(ig,mat);pm.castShadow=!inside;pm.receiveShadow=true;pm.renderOrder=2;G.add(pm)}
      return}
    // puntos de apoyo: encima de la capa que tenga debajo o, si no hay ninguna, sobre la propia tecla
    const sup=(x,y)=>{const h=hAt(x,y,i);return h==null?capAt(x,y):h};
    if(ly.kind==="stroke"){
      const r=1.5*sc;
      ly.pts.forEach(pp=>{if(pp.length<2)return;const hs=pp.map(q=>sup(q.x,q.y)),hm=Math.max(...hs);
        const v=pp.map(q=>new THREE.Vector3((q.x-vw/2)*sc,hm+r*.35,(q.y-vh/2)*sc));
        const curve=new THREE.CatmullRomCurve3(v,false,"centripetal",.2);
        const tg=new THREE.TubeGeometry(curve,Math.max(8,pp.length*3),r,10,false);
        const m=new THREE.Mesh(tg,resin(ly.c));m.castShadow=true;G.add(m);
        for(const e of[v[0],v[v.length-1]]){const cap=new THREE.Mesh(new THREE.SphereGeometry(r,12,8),m.material);cap.position.copy(e);G.add(cap)}});
      return}
    // brillo / barniz semitransparente encima
    const geo=new THREE.ShapeGeometry(ly.shapes,24);geo.rotateX(Math.PI/2);geo.scale(sc,sc,sc);
    const pos=geo.attributes.position;
    for(let q=0;q<pos.count;q++){const x=pos.getX(q)/sc,y=pos.getZ(q)/sc;pos.setXYZ(q,(x-vw/2)*sc,sup(x,y)+.0035,(y-vh/2)*sc)}
    geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,ly.kind==="inlay"?new THREE.MeshStandardMaterial({color:new THREE.Color(ly.c),roughness:.55,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2})
      :new THREE.MeshPhysicalMaterial({color:new THREE.Color(ly.c),transparent:true,opacity:ly.o*.85,roughness:.12,clearcoat:1,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));
    G.add(m)});
}
/* las texturas de las leyendas se guardan entre reconstrucciones: cambiar el color de la carcasa, el peso o el fondo no las vuelve a dibujar
   (es lo más caro de cada reconstrucción). Se reconocen por todo lo que cambia su dibujo; las menos usadas se liberan. */
const LEGC=new Map(),LOWMEM=!!((navigator.deviceMemory&&navigator.deviceMemory<=4)||(window.matchMedia&&matchMedia("(pointer:coarse)").matches)); // móviles y equipos justos de memoria: texturas más ligeras
function legendTextureC(k,top,leg,cg,art){
  const sig=[k.id,k.x,k.y,k.w,k.h,k.iso?1:0,top,leg,cg.topW,cg.topD,cg.isoTopD,art?[art.id,art.el?1:0,art.print?1:0].join(","):"",art?"":JSON.stringify(keyLegend(k)),
    st.legendPos,st.kanaCol,st.pat.id!=="none"?[st.pat.id,st.pat.col,st.pat.op,KB_WH].join(","):"",document.fonts?document.fonts.status:""].join("|");
  let t=LEGC.get(sig);(K3.legUsed||(K3.legUsed=new Set())).add(sig);if(t){LEGC.delete(sig);LEGC.set(sig,t);return t}
  t=legendTexture(k,top,leg,cg,art);t.userData.keep=1;LEGC.set(sig,t);
  if(LEGC.size>(LOWMEM?100:180)){const [k0,t0]=LEGC.entries().next().value;LEGC.delete(k0);t0.dispose()}
  return t}
function legendTexture(k,top,leg,cg,art){
  const PX=LOWMEM?256:384,cw=Math.max(48,Math.round(cg.topW*PX)),ch=Math.max(48,Math.round(cg.topD*PX)); // más píxeles: leyendas y estampados nítidos de cerca
  const cv=document.createElement("canvas");cv.width=cw;cv.height=ch;const c=cv.getContext("2d");
  c.fillStyle=top;c.fillRect(0,0,cw,ch);
  if(art&&!art.img&&!art.print){ // resina: el color tiene profundidad, más claro en el centro y más denso en los bordes
    const g2=c.createRadialGradient(cw*.45,ch*.4,Math.min(cw,ch)*.08,cw/2,ch/2,Math.max(cw,ch)*.75);g2.addColorStop(0,shade(top,.16));g2.addColorStop(.6,top);g2.addColorStop(1,shade(top,-.22));c.fillStyle=g2;c.fillRect(0,0,cw,ch);
    let sd=(k.id.length*7919)%2147483647||1;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
    for(let i=0;i<cw*ch/900;i++){c.fillStyle=`rgba(255,255,255,${.05+rnd()*.16})`;const r=.6+rnd()*1.3;c.beginPath();c.arc(rnd()*cw,rnd()*ch,r,0,7);c.fill()}}
  if(!art&&top!=="#000000"&&st.pat.id!=="none"){const PP=128,pc=patCanvas(KB_WH[0],KB_WH[1],PP);if(pc){const w2=k.iso?1.5:k.w,h2=k.iso?2:k.h;c.globalAlpha=st.pat.op;c.drawImage(pc,k.x*PP,k.y*PP,w2*PP,h2*PP,0,0,cw,ch);c.globalAlpha=1}}
  if(art&&art.print){const [vw,vh]=art.vb||[100,100],ah=k.iso?Math.round(cg.isoTopD*PX):ch,sc=Math.min(cw/vw,ah/vh)*.9;
    c.save();c.translate((cw-vw*sc)/2,(ah-vh*sc)/2);c.scale(sc,sc);c.lineCap="round";c.lineJoin="round";
    art.L.forEach(([d,col,o])=>{const p2=new Path2D(d);c.globalAlpha=o||1;if(/Z/i.test(d)){c.fillStyle=col;c.fill(p2,"evenodd")}else{c.strokeStyle=col;c.lineWidth=4;c.stroke(p2)}});c.restore();c.globalAlpha=1}
  else if(art){if(art.img&&art.el){const m=Math.max(cw/art.el.width,ch/art.el.height),w=art.el.width*m,h=art.el.height*m;c.drawImage(art.el,(cw-w)/2,(ch-h)/2,w,h)}}
  const L=art?null:keyLegend(k);
  if(L){
    const ctr=st.legendPos==="center",ah=k.iso?Math.round(cg.isoTopD*PX):ch,pad=PX*.09,cx=cw/2,cy=ah/2;
    const font=(s,w)=>`${w||500} ${Math.round(s)}px ${FONT}`;
    const put=(s,x,y,size,al,w,op)=>{c.font=font(size,w);c.textAlign=al||"left";c.globalAlpha=op||1;c.fillStyle=leg;c.fillText(s,x,y);c.globalAlpha=1};
    const alt=s=>{if(!s)return;if(L.k)put(s,cw-pad,pad+PX*.15,PX*.14,"right",500,.72);else put(s,cw-pad,ah-pad,PX*.17,"right",500,.72)};
    const kput=(s,x,y,size,al,op)=>{c.font=`500 ${Math.round(size)}px ${KFONT}`;c.textAlign=al;c.globalAlpha=op||1;c.fillStyle=st.kanaCol||leg;c.fillText(s,x,y);c.globalAlpha=1};
    if(L.k&&st.legendPos!=="front"){if(st.legendPos==="top")kput(L.k,pad,ah-pad,PX*.2,"left",.92);else kput(L.k,cw-pad,ah-pad,PX*.21,"right",.92)}
    const top=st.legendPos==="top",front=st.legendPos==="front";
    if(front){} // la leyenda va en la cara frontal (frontLegend), la parte de arriba queda lisa
    else if(L.t==="kana")kput(L.m,cx,cy+PX*.12,PX*.34,"center");
    else if(top&&L.t==="letter"){put(L.b,cx,pad+PX*.26,PX*.27,"center",600);alt(L.a)}
    else if(top&&L.t==="sym"){if(L.s){put(L.s,cx,pad+PX*.2,PX*.2,"center");put(L.b,cx,pad+PX*.43,PX*.2,"center")}else put(L.b,cx,pad+PX*.26,PX*.26,"center");alt(L.a)}
    else if(top&&L.t==="mod"){let fs=PX*.16;c.font=font(fs);const w=c.measureText(L.m).width;if(w>cw-2*pad)fs=Math.max(PX*.1,fs*(cw-2*pad)/w);put(L.m,cx,pad+fs*1.1,fs,"center")}
    else if(L.t==="arrow")put(L.m,cx,cy+PX*.11,PX*.32,"center",600);
    else if(L.t==="art")put(L.m,cx,cy+PX*.16,PX*.46,"center",700);
    else if(L.t==="letter"){if(ctr)put(L.b,cx,cy+PX*.1,PX*.3,"center",600);else put(L.b,pad,pad+PX*.24,PX*.28,"left",600);alt(L.a)}
    else if(L.t==="sym"){
      if(ctr){if(L.s){put(L.s,cx,cy-PX*.03,PX*.22,"center");put(L.b,cx,cy+PX*.24,PX*.22,"center")}else put(L.b,cx,cy+PX*.1,PX*.28,"center")}
      else{if(L.s){put(L.s,pad,pad+PX*.2,PX*.22);put(L.b,pad,ah-pad,PX*.22)}else put(L.b,pad,pad+PX*.24,PX*.28)}
      alt(L.a)}
    else{
      let fs=PX*.17;const maxW=cw-2*pad,words=L.m.split(" ");c.font=font(fs);let lines=[L.m];
      if(c.measureText(L.m).width>maxW&&words.length>1)lines=[words[0],words.slice(1).join(" ")];
      const lw=Math.max(...lines.map(s=>c.measureText(s).width));if(lw>maxW)fs=Math.max(PX*.11,fs*maxW/lw);
      lines.forEach((s,i)=>{if(ctr)put(s,cx,cy+fs*.35+(i-(lines.length-1)/2)*fs*1.25,fs,"center");else put(s,pad,pad+fs+i*fs*1.25,fs)});
    }
  }
  const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=Math.min(16,K3.r.capabilities.getMaxAnisotropy());
  return tx;
}
function knobTextures(){ // relieve del moleteado y cepillado circular de la tapa (compartidos)
  if(K3.knobTex)return K3.knobTex;
  const a=document.createElement("canvas");a.width=1024;a.height=8;const c=a.getContext("2d");
  for(let i=0;i<1024;i++){const v=128+100*Math.sin(i/1024*Math.PI*2*120);c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(i,0,1,8)}
  const knurl=new THREE.CanvasTexture(a);knurl.wrapS=THREE.RepeatWrapping;
  const b=document.createElement("canvas");b.width=b.height=256;const d=b.getContext("2d");d.fillStyle="#c9ccd2";d.fillRect(0,0,256,256);
  for(let r2=4;r2<128;r2+=1.2){d.strokeStyle=`rgba(${Math.random()<.5?255:60},${Math.random()<.5?255:60},${Math.random()<.5?255:60},.10)`;d.beginPath();d.arc(128,128,r2,0,Math.PI*2);d.stroke()}
  const brushed=new THREE.CanvasTexture(b);brushed.encoding=THREE.sRGBEncoding;
  knurl.userData.keep=brushed.userData.keep=1;return(K3.knobTex={knurl,brushed})}
function frontLegend(k,cg,col,glow){ // plano pegado a la cara frontal de la keycap con la leyenda
  const L=keyLegend(k);if(!L||!cg.front)return null;const F=cg.front;
  let s2=L.t==="mod"?L.m:L.t==="sym"?(L.s?L.s+" "+L.b:L.b):L.t==="letter"?L.b:L.m;if(!s2)return null;if(L.k)s2+=" "+L.k;
  const len=Math.hypot(F.yt,F.zb-F.zt),PX=320,cv=document.createElement("canvas");cv.width=Math.max(32,Math.round(F.w*PX));cv.height=Math.max(16,Math.round(len*PX));
  const c=cv.getContext("2d"),FF=(L.k||L.t==="kana")?KFONT:FONT;let fs=cv.height*.36;c.font=`700 ${fs}px ${FF}`;const tw=c.measureText(s2).width;if(tw>cv.width*.8){fs*=cv.width*.8/tw;c.font=`700 ${fs}px ${FF}`}
  c.textAlign="center";c.textBaseline="middle";c.fillStyle=col;c.fillText(s2,cv.width/2,cv.height*.5);
  const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
  const mat=new THREE.MeshStandardMaterial({map:tx,transparent:true,depthWrite:false,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2});
  if(glow){mat.emissive=new THREE.Color(0xffffff);mat.emissiveMap=tx;mat.emissiveIntensity=.9}
  // malla que sigue la curva real de la pared frontal (mismos niveles que buildCap) para que no quede enterrada
  const FX=CAP_FX,FY=CAP_FY,pos=[],uv=[],idx=[],th=Math.atan2(F.zb-F.zt,F.yt),oy=Math.sin(th)*.006,oz=Math.cos(th)*.006;
  FX.forEach((fx,j)=>{const z=F.zb+(F.zt-F.zb)*fx,y=F.yt*FY[j],hw=(F.wb/2+(F.wt-F.wb)/2*fx)*.86;
    pos.push(F.xc-hw,y+oy,z+oz,F.xc+hw,y+oy,z+oz);uv.push(.07,FY[j]*.92+.04,.93,FY[j]*.92+.04)});
  for(let j=0;j<FX.length-1;j++){const a2=j*2;idx.push(a2,a2+1,a2+2,a2+1,a2+3,a2+2)}
  const gg=new THREE.BufferGeometry();gg.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));gg.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));gg.setIndex(idx);gg.computeVertexNormals();
  return new THREE.Mesh(gg,mat)}
function woodTexture(col){
  const cv=document.createElement("canvas");cv.width=512;cv.height=256;const c=cv.getContext("2d");
  c.fillStyle=col;c.fillRect(0,0,512,256);c.strokeStyle=shade(col,-.3);c.globalAlpha=.45;
  for(let i=0;i<40;i++){c.lineWidth=1+Math.random()*2;c.beginPath();const y=Math.random()*256;c.moveTo(0,y);
    for(let x=0;x<=512;x+=32)c.lineTo(x,y+Math.sin(x/70+i)*6+Math.random()*2);c.stroke()}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.08,.08);return t;
}
function caseMaterial(){
  const col=new THREE.Color(st.caseColor),m=st.material;
  const o={color:col,metalness:.1,roughness:.6};
  if(m==="alu")Object.assign(o,{metalness:.6,roughness:.32});
  if(m==="ecoat")Object.assign(o,{metalness:.05,roughness:.88});
  if(m==="abs")Object.assign(o,{metalness:0,roughness:.55});
  if(m==="brass")Object.assign(o,{metalness:.95,roughness:.18});
  if(m==="pc")Object.assign(o,{metalness:0,roughness:.3,transparent:true,opacity:.62});
  if(m==="acr")Object.assign(o,{metalness:0,roughness:.05,transparent:true,opacity:.38});
  if(m==="wood"){Object.assign(o,{metalness:0,roughness:.75,map:woodTexture(st.caseColor)});o.color=new THREE.Color("#ffffff")}
  o.envMapIntensity=((m==="alu"||m==="brass")?.9:.45)*(1-.45*lum(st.caseColor)); // los colores claros no se queman
  if(m==="alu"||m==="ecoat"||m==="abs"){o.bumpMap=caseGrain();o.bumpScale=m==="alu"?.0015:.0025} // micro-grano del anodizado / del plástico
  if(m==="alu"||m==="ecoat"){Object.assign(o,{clearcoat:m==="alu"?.32:.12,clearcoatRoughness:m==="alu"?.38:.7});return new THREE.MeshPhysicalMaterial(o)} // capa de óxido sellada del anodizado: brillo suave que marca las formas aunque la carcasa sea negra
  return new THREE.MeshStandardMaterial(o);
}
/* resina de artisan: nubes de color dentro de resina transparente (como los artisans de AliExpress) */
function resinCloud(col,seed,wu,hu){
  const key=[col,seed,wu,hu].join("|");resinCloud.c=resinCloud.c||new Map();if(resinCloud.c.has(key))return resinCloud.c.get(key);
  const W=Math.round(Math.min(1024,160*wu)),H=Math.round(Math.min(512,160*hu)),cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d");
  let sd=(seed*9301+49297)%233280||7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const oct=[[5,.5],[11,.28],[23,.14],[47,.08]].map(([n,a])=>{const gw=Math.ceil(n*wu/Math.max(1,hu))+2,gh=n+2,g=[];for(let i=0;i<gw*gh;i++)g.push(rnd());return{n,a,gw,gh,g}});
  const sm=t=>t*t*(3-2*t),noise=(x,y)=>{let v=0;for(const o of oct){const fx=x*(o.gw-2),fy=y*(o.gh-2),ix=Math.floor(fx),iy=Math.floor(fy),tx=sm(fx-ix),ty=sm(fy-iy),G=(a,b)=>o.g[(b%o.gh)*o.gw+(a%o.gw)];
    v+=o.a*((G(ix,iy)*(1-tx)+G(ix+1,iy)*tx)*(1-ty)+(G(ix,iy+1)*(1-tx)+G(ix+1,iy+1)*tx)*ty)}return v};
  const im=c.createImageData(W,H),[r0,g0,b0]=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),fill=.35+rnd()*.4,dir=rnd()<.5; // cuánto "humo" lleva y desde qué lado entra
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x/W,v=y/H,n=noise(u,v),side=dir?u:1-u,mask=Math.min(1,Math.max(0,(n*1.25+(fill-side)*1.1)));
    const ed=Math.min(1,Math.min(u,1-u)*W/14,Math.min(v,1-v)*H/14),a=Math.pow(mask,1.6)*ed,sh=.75+n*.55,o=(y*W+x)*4;im.data[o]=Math.min(255,r0*sh);im.data[o+1]=Math.min(255,g0*sh);im.data[o+2]=Math.min(255,b0*sh);im.data[o+3]=Math.round(255*Math.min(.93,a))}
  c.putImageData(im,0,0);
  for(let i=0;i<W*H/700;i++){c.fillStyle=`rgba(255,255,255,${.15+rnd()*.5})`;c.beginPath();c.arc(rnd()*W,rnd()*H,.4+rnd()*1.1,0,7);c.fill()} // purpurina
  resinCloud.c.set(key,cv);return cv}
function caseGrain(){if(K3.grain)return K3.grain;const cv=document.createElement("canvas");cv.width=cv.height=256;const c=cv.getContext("2d"),im=c.createImageData(256,256);
  for(let i=0;i<im.data.length;i+=4){const v=120+Math.random()*16;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}c.putImageData(im,0,0);
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(6,6);return(K3.grain=t)}
function pbtNoise(){ // textura de grano fino tipo PBT (compartida)
  if(K3.noise)return K3.noise;const cv=document.createElement("canvas");cv.width=cv.height=256;const c=cv.getContext("2d"),im=c.createImageData(256,256);
  for(let i=0;i<im.data.length;i+=4){const v=118+Math.random()*20;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}c.putImageData(im,0,0);
  const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);K3.noise=t;return t;
}
function rgbTexture(){const t=new THREE.CanvasTexture(rgbCanvas(512,96));t.encoding=THREE.sRGBEncoding;return t}
function pcbTexture(W,H){
  const PX=48,cv=document.createElement("canvas");cv.width=Math.round(W*PX);cv.height=Math.round(H*PX);const c=cv.getContext("2d");
  c.fillStyle="#123a28";c.fillRect(0,0,cv.width,cv.height);c.strokeStyle="#1f5a3e";c.lineWidth=2;
  for(let i=0;i<60;i++){c.beginPath();let x=Math.random()*cv.width,y=Math.random()*cv.height;c.moveTo(x,y);for(let j=0;j<4;j++){if(j%2)x+=(Math.random()-.5)*160;else y+=(Math.random()-.5)*120;c.lineTo(x,y)}c.stroke()}
  c.fillStyle="#c9a24a";for(let i=0;i<220;i++)c.fillRect(Math.random()*cv.width,Math.random()*cv.height,3,3);
  c.fillStyle="#0b0b0b";for(let i=0;i<6;i++)c.fillRect(Math.random()*(cv.width-60),Math.random()*(cv.height-40),40+Math.random()*30,22+Math.random()*16);
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;return t;
}
function plateAO(keys,W,H,cw,cd,pad,padT,col){
  const w=cw-.2,d=cd-.2,PX=40;
  const key=[W,H,cw,cd,pad,padT,col,keys.map(k=>k.dev?"":[k.x,k.y,k.w,k.h,k.iso?1:0].join(",")).join(";")].join("|");
  plateAO.c=plateAO.c||new Map();let cv=plateAO.c.get(key); // la sombra de la placa solo cambia si cambia el layout o el color: se reutiliza
  if(!cv){cv=plateAOdraw(keys,w,d,cw,cd,pad,padT,W,H,col,PX);plateAO.c.set(key,cv);if(plateAO.c.size>12)plateAO.c.delete(plateAO.c.keys().next().value)}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.repeat.set(1/w,1/d);t.offset.set(.5,.5);t.anisotropy=8;return t}
function plateAOdraw(keys,w,d,cw,cd,pad,padT,W,H,col,PX){
  const cv=document.createElement("canvas");cv.width=Math.round(w*PX);cv.height=Math.round(d*PX);const c=cv.getContext("2d");
  c.fillStyle=col;c.fillRect(0,0,cv.width,cv.height);
  const X=x=>(x/w+.5)*cv.width,Y=z=>(z/d+.5)*cv.height;
  c.save();c.shadowColor="rgba(0,0,0,.6)";c.shadowBlur=PX*.28;c.fillStyle="rgba(0,0,0,.3)";
  const rect=(x,z,kw,kh)=>c.fillRect(X(x+.1),Y(z+.1),(kw-.2)*PX,(kh-.2)*PX);
  for(const k of keys){if(k.dev)continue;const x0=-cw/2+pad+k.x,z0=-cd/2+padT+k.y;
    if(k.iso){rect(x0,z0,1.5,1);rect(x0+.25,z0+1,1.25,1)}else rect(x0,z0,k.w,k.h)}
  c.restore();
  const hx=X(-cw/2+pad-.1),hz=Y(-cd/2+padT-.1),hw=(W+.2)*PX,hh=(H+.2)*PX,e=PX*.4;
  const lg2=(x0,y0,x1,y1)=>{const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,"rgba(0,0,0,.5)");g.addColorStop(1,"rgba(0,0,0,0)");return g};
  c.fillStyle=lg2(hx,0,hx+e,0);c.fillRect(hx,hz,e,hh);c.fillStyle=lg2(hx+hw,0,hx+hw-e,0);c.fillRect(hx+hw-e,hz,e,hh);
  c.fillStyle=lg2(0,hz,0,hz+e);c.fillRect(hx,hz,hw,e);c.fillStyle=lg2(0,hz+hh,0,hz+hh-e);c.fillRect(hx,hz+hh-e,hw,e);
  return cv}
/* superficie de mesa en 3D (madera, alfombrilla, mármol…): textura procedural que recibe sombras y se funde con el fondo */
function deskTexture(kind){const N=1024,cv=document.createElement("canvas");cv.width=cv.height=N;const c=cv.getContext("2d"),R=(a,b)=>a+Math.random()*(b-a);
  const noise=(amt,alpha)=>{const im=c.getImageData(0,0,N,N),d=im.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*amt;d[i]+=n;d[i+1]+=n;d[i+2]+=n;if(alpha)d[i+3]=255}c.putImageData(im,0,0)};
  if(kind==="wood"||kind==="walnut"){const base=kind==="wood"?["#8a5f3c","#7a5232","#94683f","#6f4a2d"]:["#3d2719","#33200f","#47301f","#2c1b10"];const pw=N/4;
    for(let p=0;p<4;p++){c.fillStyle=base[p%base.length];c.fillRect(p*pw,0,pw,N);c.save();c.beginPath();c.rect(p*pw,0,pw,N);c.clip();
      for(let i=0;i<70;i++){const x=p*pw+R(0,pw),w=R(.6,3.2);c.strokeStyle=`rgba(${kind==="wood"?"40,22,8":"10,5,2"},${R(.05,.22)})`;c.lineWidth=w;c.beginPath();c.moveTo(x,0);
        for(let y=0;y<=N;y+=32)c.lineTo(x+Math.sin(y/R(60,140)+i)*R(2,7),y);c.stroke()}
      if(Math.random()<.7){const ky=R(100,N-100),kx=p*pw+R(20,pw-20);for(let r=26;r>2;r-=4){c.strokeStyle=`rgba(30,15,5,${.08})`;c.lineWidth=2;c.beginPath();c.ellipse(kx,ky,r*.55,r*1.6,0,0,Math.PI*2);c.stroke()}}
      c.restore();c.fillStyle="rgba(0,0,0,.35)";c.fillRect(p*pw,0,2,N)}
    noise(14)}
  else if(kind==="mat"){c.fillStyle="#1c1d20";c.fillRect(0,0,N,N);noise(18);for(let i=0;i<N;i+=3){c.fillStyle=`rgba(255,255,255,${R(0,.025)})`;c.fillRect(0,i,N,1)}}
  else if(kind==="felt"){c.fillStyle="#2f5a42";c.fillRect(0,0,N,N);noise(26)}
  else if(kind==="marble"){c.fillStyle="#efedea";c.fillRect(0,0,N,N);c.filter="blur(1.5px)";
    for(let i=0;i<14;i++){c.strokeStyle=`rgba(120,118,115,${R(.08,.3)})`;c.lineWidth=R(.8,3.5);c.beginPath();let x=R(0,N),y=0;c.moveTo(x,y);while(y<N){x+=R(-40,40);y+=R(20,60);c.lineTo(x,y)}c.stroke()}
    c.filter="none";noise(8)}
  else{c.fillStyle="#e9e8e4";c.fillRect(0,0,N,N);noise(6)}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
function updateDesk(){if(!K3.ok)return;const kind=(BGS[st.bg]||[])[3]||"";if(updateDesk.kind===kind)return;updateDesk.kind=kind;
  if(K3.desk){K3.scene.remove(K3.desk);K3.desk.geometry.dispose();K3.desk.material.map&&K3.desk.material.map.dispose();K3.desk.material.dispose();K3.desk=null}
  if(K3.floor)K3.floor.visible=!kind;if(!kind){K3.dirty=true;return}
  const map=deskTexture(kind),rep={wood:2.2,walnut:2.2,mat:6,felt:5,marble:1.6,studio:3}[kind]||2;map.repeat.set(rep,rep);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(64,64),new THREE.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:{wood:.62,walnut:.5,mat:.95,felt:.98,marble:.25,studio:.85}[kind],metalness:0,envMapIntensity:kind==="marble"?.8:.35}));
  m.material.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nvarying vec2 vDeskP;").replace("#include <begin_vertex>","#include <begin_vertex>\nvDeskP=position.xy;");
    sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nvarying vec2 vDeskP;").replace("#include <output_fragment>","diffuseColor.a*=1.0-smoothstep(11.0,27.0,length(vDeskP*vec2(1.0,1.25)));\n#include <output_fragment>")};
  m.rotation.x=-Math.PI/2;m.position.y=-.004;m.receiveShadow=true;m.renderOrder=-1;K3.scene.add(m);K3.desk=m;K3.r.shadowMap.needsUpdate=true;K3.dirty=true}
function contactShadow(w,d){
  let cv=contactShadow.cv;if(!cv){cv=contactShadow.cv=document.createElement("canvas");cv.width=cv.height=128;const c=cv.getContext("2d");
  const gr=c.createRadialGradient(64,64,10,64,64,64);gr.addColorStop(0,"rgba(0,0,0,0.55)");gr.addColorStop(.6,"rgba(0,0,0,0.25)");gr.addColorStop(1,"rgba(0,0,0,0)");
  c.fillStyle=gr;c.fillRect(0,0,128,128)}const t=new THREE.CanvasTexture(cv);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.y=.003;m.renderOrder=-1;return m;
}
function loadArtImg(a){ // imagen de un artisan propio como elemento <img> (cacheado)
  if(!a||!a.img)return a;if(!loadArtImg.c)loadArtImg.c=new Map();
  let im=loadArtImg.c.get(a.id);if(!im){im=new Image();im.src=a.img;loadArtImg.c.set(a.id,im);im.onload=()=>schedule3D()}
  return Object.assign({},a,{el:im.complete&&im.naturalWidth?im:null});
}
function badgeTexture(text,style,w,h){ // textura de la placa: lisa con bisel o con el texto del usuario (nunca logos de marca)
  const PX=256,cv=document.createElement("canvas");cv.width=Math.round(w*PX);cv.height=Math.round(h*PX);const c=cv.getContext("2d");
  const base={silver:"#d7d9de",gold:"#d6b25a",black:"#1b1c1f",printed:"rgba(0,0,0,0)",light:"#f4f4f6"}[style]||"#d7d9de";
  if(style!=="printed"){const g=c.createLinearGradient(0,0,cv.width,cv.height);g.addColorStop(0,shade(base,.18));g.addColorStop(.5,base);g.addColorStop(1,shade(base,-.18));c.fillStyle=g;c.fillRect(0,0,cv.width,cv.height)}
  if(text){let fs=cv.height*.55;c.font=`700 ${fs}px ${FONT}`;const tw=c.measureText(text).width;if(tw>cv.width*.86){fs*=cv.width*.86/tw;c.font=`700 ${fs}px ${FONT}`}
    c.textAlign="center";c.textBaseline="middle";
    const ink=style==="black"?"#c9ccd2":style==="printed"?(lum(st.caseColor)>.55?"#2a2b2f":"#d9dce2"):style==="light"?"#7a5cff":shade(base,-.55);
    if(style!=="printed"&&style!=="light"){c.fillStyle="rgba(255,255,255,.35)";c.fillText(text,cv.width/2+1,cv.height/2+1)}
    c.fillStyle=ink;c.fillText(text,cv.width/2,cv.height/2)}
  else if(style!=="printed"){c.strokeStyle="rgba(0,0,0,.18)";c.lineWidth=2;c.strokeRect(5,5,cv.width-10,cv.height-10)}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function badgeMesh(w,h){const L=st.look,tx=badgeTexture(L.bt,L.bs,w,h);
  if(L.bs==="printed")return L.bt?new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})):null;
  const g=new THREE.BoxGeometry(w,h,.035);
  const mat=L.bs==="light"?new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.55,roughness:.4})
    :new THREE.MeshStandardMaterial({map:tx,metalness:L.bs==="black"?.4:1,roughness:L.bs==="black"?.45:.22,envMapIntensity:1});
  const side=new THREE.MeshStandardMaterial({color:new THREE.Color(L.bs==="gold"?"#b8933e":L.bs==="black"?"#121214":"#b9bcc2"),metalness:1,roughness:.3});
  const m=new THREE.Mesh(g,[side,side,side,side,mat,side]);m.castShadow=true;return m}
function gapTexture(){const cv=document.createElement("canvas"),W=512,H=128;cv.width=W;cv.height=H;const c=cv.getContext("2d");
  c.fillStyle="#0b0c0f";c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(255,255,255,.07)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,W,H*.5);
  c.textAlign="center";c.textBaseline="middle";const x0=W-W*.39;
  for(let i=0;i<3;i++){const cx=x0+i*W*.15,on=i===0;if(on){const r=c.createRadialGradient(cx,H*.38,0,cx,H*.38,26);r.addColorStop(0,"rgba(190,255,215,.9)");r.addColorStop(1,"rgba(190,255,215,0)");c.fillStyle=r;c.fillRect(cx-30,H*.38-30,60,60)}
    c.fillStyle=on?"#f2fff6":"#2c2f35";c.beginPath();c.arc(cx,H*.38,8,0,Math.PI*2);c.fill();c.fillStyle="#9aa0a8";c.font="600 24px system-ui,sans-serif";c.fillText(GAP_ICONS[i],cx,H*.78)}
  const L=st.look;if(L.bt&&L.b==="none"){c.textAlign="left";c.fillStyle="#d6d9de";c.font="800 40px system-ui,sans-serif";c.fillText(L.bt.slice(0,12),W*.06,H*.52)}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function buildNumGap(deck,d){const gap=numGap(d.keys);if(!gap)return false;
  const w=gap.w-.16,dz=.8,hgt=.22,tx=gapTexture();
  const top=new THREE.MeshPhysicalMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.3,roughness:.22,clearcoat:.6,clearcoatRoughness:.12,envMapIntensity:.4}),side=new THREE.MeshStandardMaterial({color:0x101114,roughness:.5});
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,hgt,dz),[side,side,top,side,side,side]);m.castShadow=true;m.receiveShadow=true;
  const zz=-d.cd/2+d.padT+gap.y+.5;m.position.set(-d.cw/2+d.pad+gap.x+gap.w/2,-d.well+hgt/2,(zz-d.zF)/Math.cos(d.a));deck.add(m);return true}
function buildBadge(G,deck,d){const L=st.look,gapped=buildNumGap(deck,d);
  if(L.ind!=="none"&&!(gapped&&L.ind==="tr")){ // LEDs de estado
    const lm=new THREE.MeshBasicMaterial({color:0xf2fff6,toneMapped:false}),gm=new THREE.CylinderGeometry(.035,.035,.03,16);
    let x0,zz,horiz=true;
    if(L.ind==="tr"){x0=d.cw/2-d.pad-1.1;zz=-d.cd/2+d.padT*.5}
    else if(L.ind==="esc"){x0=-d.cw/2+d.pad+.15;zz=-d.cd/2+d.padT*.5}
    else{const up=d.keys.find(k=>k.id==="up");if(up&&!d.keys.some(k=>!k.dev&&Math.abs(k.y-(up.y-1))<.01&&Math.abs(k.x-up.x)<.6)){x0=-d.cw/2+d.pad+up.x+.2;zz=-d.cd/2+d.padT+up.y-.5}else{x0=d.cw/2-d.pad-1.1;zz=-d.cd/2+d.padT*.5}}
    for(let i=0;i<3;i++){const m=new THREE.Mesh(gm,i===1?lm:new THREE.MeshStandardMaterial({color:0x2a2c30,roughness:.3}));
      const zz2=zz;m.position.set(x0+i*.26,(L.ind==="arrows"&&zz>-d.cd/2+d.padT?-d.well:d.bvt)+.01,(zz2-d.zF)/Math.cos(d.a));deck.add(m)}}
  if(L.b==="none")return;
  const top=["tr","tc","tl"].includes(L.b);
  if(top||L.b==="br"||L.b==="arrows"){
    let x,z,bz,w=1.05;
    if(top){bz=Math.max(.1,d.padT-.18);z=-d.cd/2+d.padT/2;x=L.b==="tr"?d.cw/2-d.pad-w/2-.15:L.b==="tl"?-d.cw/2+d.pad+w/2+.15:0}
    else if(L.b==="br"){bz=Math.max(.1,d.padB-.18);z=d.cd/2-d.padB/2;x=d.cw/2-d.pad-w/2-.15}
    else{const up=d.keys.find(k=>k.id==="up");if(!up)return;bz=.38;w=1.6;x=-d.cw/2+d.pad+up.x+.5;z=-d.cd/2+d.padT+up.y-.55}
    const h=Math.min(.32,bz),m=badgeMesh(w,h);if(!m)return;
    m.rotation.x=-Math.PI/2;const onPlate=L.b==="arrows";m.position.set(x,(onPlate?-d.well:d.bvt)+.02,(z-d.zF)/Math.cos(d.a));deck.add(m);return}
  if(L.b==="front"){const m=badgeMesh(1.3,Math.min(.3,d.hF*.4));if(!m)return;m.position.set(0,d.hF*.45,d.cd/2+d.bvs+.02);G.add(m);return}
  if(L.b==="back"&&st.look.w!=="none"&&st.look.w!=="glass")return; // el texto va grabado en el peso
  if(L.b==="back"){const m=badgeMesh(1.6,Math.min(.38,d.backH*.3));if(!m)return;m.rotation.y=Math.PI;m.position.set(0,d.backH*(st.look.w==="none"?.5:.78),-d.cd/2-d.bvs-(st.look.w==="none"?.02:.05));G.add(m);return}
  if(L.b==="space"&&st.view!=="switches"){const sp=d.keys.find(k=>k.id==="space");if(!sp)return;const m=badgeMesh(.9,.11);if(!m)return;
    const cz=-d.cd/2+d.padT+sp.y+sp.h;m.position.set(-d.cw/2+d.pad+sp.x+sp.w/2,-d.well+.42,(cz-d.zF)/Math.cos(d.a)+.005);m.rotation.x=-.2;deck.add(m)}}
function buildRear(G,d){const L=st.look,dark=new THREE.MeshStandardMaterial({color:0x08080a,roughness:.5});
  const port=()=>{const g=new THREE.Group();const o=new THREE.Mesh(new THREE.BoxGeometry(.5,.2,.05),new THREE.MeshStandardMaterial({color:0x9a9da3,metalness:1,roughness:.3}));g.add(o);
    const i=new THREE.Mesh(new THREE.BoxGeometry(.42,.13,.06),dark);g.add(i);return g};
  const p=port(),yb=d.backH*.55;
  if(L.u==="sl"||L.u==="sr"){const sg=L.u==="sl"?-1:1;p.rotation.y=Math.PI/2;p.position.set(sg*(d.cw/2+d.bvs+.005),Math.min(d.hF*.5,yb),-d.cd/2+1.2)}
  else if(L.u==="front"){p.position.set(0,d.hF*.45,d.cd/2+d.bvs+.005)}
  else{const x=L.u==="center"?0:L.u==="right"?d.cw/2-d.pad-1.4:-d.cw/2+d.pad+1.4;p.position.set(x,yb,-d.cd/2-d.bvs+.01)}
  G.add(p);
  for(let i=0;i<L.t;i++){ // interruptores deslizantes (modo inalámbrico, Win/Mac…)
    const g=new THREE.Group(),base=new THREE.Mesh(new THREE.BoxGeometry(.36,.12,.04),dark),knob=new THREE.Mesh(new THREE.BoxGeometry(.12,.08,.06),new THREE.MeshStandardMaterial({color:0x8d9096,roughness:.4,metalness:.4}));
    knob.position.x=i%2?.08:-.08;g.add(base,knob);
    if(L.u==="sl"||L.u==="sr"){const sg=L.u==="sl"?-1:1;g.rotation.y=Math.PI/2;g.position.set(sg*(d.cw/2+d.bvs+.005),Math.min(d.hF*.5,yb),-d.cd/2+1.85+i*.5)}
    else{const x0=L.u==="right"?d.cw/2-d.pad-2.2:L.u==="center"?.75:-d.cw/2+d.pad+2.2;g.position.set(L.u==="right"?x0-i*.5:x0+i*.5,yb,-d.cd/2-d.bvs+.005)}
    G.add(g)}
  if(L.w!=="none"){ // peso trasero
    const col=L.wf==="pvd"?"#2a2b30":L.wf==="colored"?shade(st.caseColor,-.08):st.material==="brass"?"#aeb1b8":(lum(st.caseColor)>.55?"#c9a24a":"#b4b7be");
    const wtex=(()=>{const cv=document.createElement("canvas");cv.width=512;cv.height=128;const c=cv.getContext("2d");
      if(L.wf==="brushed"){c.fillStyle="#c8cbd0";c.fillRect(0,0,512,128);for(let i=0;i<260;i++){c.strokeStyle=`rgba(${Math.random()<.5?255:90},${Math.random()<.5?255:90},${Math.random()<.5?255:90},.12)`;c.beginPath();const y=Math.random()*128;c.moveTo(0,y);c.lineTo(512,y+Math.random()*2-1);c.stroke()}}
      else{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,"#f4f5f7");g.addColorStop(.35,"#9a9da3");g.addColorStop(.5,"#e9ebee");g.addColorStop(.62,"#6f7279");g.addColorStop(1,"#c9ccd1");c.fillStyle=g;c.fillRect(0,0,512,128);
        const h=c.createLinearGradient(0,0,512,0);h.addColorStop(0,"rgba(255,255,255,0)");h.addColorStop(.3,"rgba(255,255,255,.35)");h.addColorStop(.42,"rgba(255,255,255,0)");c.fillStyle=h;c.fillRect(0,0,512,128)}
      if(L.b==="back"&&L.bt){c.font="700 54px "+FONT;c.textAlign="center";c.textBaseline="middle";c.fillStyle="rgba(0,0,0,.45)";c.fillText(L.bt,257,66);c.fillStyle="rgba(255,255,255,.55)";c.fillText(L.bt,256,64)}
      const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;return t})();
    const mat=L.w==="glass"?new THREE.MeshPhysicalMaterial({color:0x101114,metalness:0,roughness:.05,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.2})
      :new THREE.MeshStandardMaterial({color:new THREE.Color(col),map:L.wf==="colored"?null:wtex,metalness:L.wf==="colored"?.5:.85,roughness:L.wf==="brushed"?.38:L.wf==="colored"?.35:.12,envMapIntensity:1.1});
    const W2={bar:Math.min(7,d.cw*.5),plate:Math.min(6,d.cw*.36),large:d.cw*.62,glass:d.cw-.5}[L.w],H2={bar:d.backH*.16,plate:d.backH*.42,large:d.backH*.6,glass:d.backH*.62}[L.w];
    const wgeo=new THREE.ExtrudeGeometry(rrShape(W2,H2,Math.min(.12,H2*.3)),{depth:.03,bevelEnabled:true,bevelThickness:.012,bevelSize:.02,bevelSegments:2,curveSegments:10});
    {const pp=wgeo.attributes.position,uv=wgeo.attributes.uv;for(let i=0;i<pp.count;i++)uv.setXY(i,(pp.getX(i)+W2/2)/W2,(pp.getY(i)+H2/2)/H2);uv.needsUpdate=true} // UV 0..1 para que el reflejo y el texto ocupen el peso entero
    wgeo.rotateY(Math.PI);const wg=new THREE.Mesh(wgeo,mat); // con bisel para que pille los reflejos como uno de verdad
    wg.position.set(L.w==="plate"&&L.u==="left"?d.cw*.12:L.w==="plate"&&L.u==="right"?-d.cw*.12:0,L.w==="bar"?d.backH*.3:d.backH*.47,-d.cd/2-d.bvs-.018);wg.castShadow=true;G.add(wg)}}
/* ============ carcasa 3D por barrido de perfil ============
   El contorno redondeado de la carcasa se "barre" siguiendo un perfil lateral: canto inferior, pared, junta entre carcasa superior e
   inferior, chaflán o filete superior, tapa y pared interior hasta la placa. Así cada diseño (dos piezas, chaflán pulido, filete
   convexo, marco elevado…) sale de los mismos datos y con aristas vivas donde las tiene una carcasa de verdad. */
const BODIES={
  "":{n:"Una pieza (bañera)"},
  split:{n:"Dos piezas con junta",seam:"groove"},
  evo:{n:"Evo80: filete convexo, LED frontal, acento espejo y trasera aparte",seam:"scoop",top:"fillet",fx:["frontLed","mirror","backpiece"]},
  evo75:{n:"Evo75: marco superior elevado y trasera aparte",seam:"scoop",top:"raised",fx:["backpiece"]},
  halo:{n:"Halo: tapa de aluminio y base translúcida con barra de luz",seam:"halo",bottom:"frost",split:.52},
  skel:{n:"Exoesqueleto con patas traseras (Mercury K1 Pro)",top:"fillet",fx:["ribs","claws"]},
  skel2:{n:"Exoesqueleto (Mercury K1)",top:"fillet",fx:["ribs"]},
  retro:{n:"Consola retro: diales y LED de encendido (8BitDo)",band:1.3,fx:["dials","power"]},
  rails:{n:"Raíles laterales con ventanas y tapa de la fila F (IQUNIX EZ)",seam:"groove",fx:["sideCuts","fcover"]}};
function bodyOf(){return BODIES[(st.look&&st.look.sh)||""]||BODIES[""]}
function bodyC2(){const L=st.look||{};return /^#[0-9a-f]{6}$/i.test(L.c2||"")?L.c2:shade(st.caseColor,lum(st.caseColor)>.5?-.12:.14)}
function bodyBand(){return bodyOf().band||0}
// anillo de un rectángulo redondeado: 4 esquinas de NC tramos (el mismo número de puntos en todos los anillos para unirlos con quads)
function rrRing(cx,cz,w,d,r,NC){r=Math.max(.008,Math.min(r,w/2-.001,d/2-.001));const P=[],hx=w/2-r,hz=d/2-r,C=[[hx,hz],[-hx,hz],[-hx,-hz],[hx,-hz]];
  for(let k=0;k<4;k++)for(let i=0;i<=NC;i++){const t=(k+i/NC)*Math.PI/2,c=Math.cos(t),s=Math.sin(t);P.push([cx+C[k][0]+r*c,cz+C[k][1]+r*s])}return P}
/* o: {W0,D0,R (contorno exterior), hole:{x0,x1,z0,z1,r}, prof:[{k:"o"|"h", d, y, m, s(suave)}], NC}
   cada punto del perfil es un anillo: "o" = contorno exterior metido d hacia dentro; "h" = hueco de las teclas agrandado d */
function sweepShell(o){const NC=o.NC||10,pos=[],uv=[],col=[],byM=new Map(),rings=[];
  const ringOf=p=>p.k==="h"?rrRing((o.hole.x0+o.hole.x1)/2,(o.hole.z0+o.hole.z1)/2,o.hole.x1-o.hole.x0+2*p.d,o.hole.z1-o.hole.z0+2*p.d,o.hole.r+p.d,NC)
                             :rrRing(0,0,o.W0-2*p.d,o.D0-2*p.d,o.R-p.d,NC);
  const addRing=(pts,y,top,ao)=>{const base=pos.length/3;let s=0;pts.forEach((q,i)=>{if(i)s+=Math.hypot(q[0]-pts[i-1][0],q[1]-pts[i-1][1]);pos.push(q[0],y,q[1]);uv.push(top?q[0]:s,top?q[1]:y);col.push(ao,ao,ao)});return base};
  const n=4*(NC+1);let prev=null;
  o.prof.forEach((p,j)=>{const pts=ringOf(p),flat=j>0&&Math.abs(p.y-o.prof[j-1].y)<1e-6&&p.k!==o.prof[j-1].k;
    // anillo "de entrada" (cierra el tramo anterior) y "de salida" (abre el siguiente): si el punto es suave se comparten y la normal se promedia
    const ao=p.ao==null?1:p.ao,inR=addRing(pts,p.y,flat,ao),outR=p.s?inR:addRing(pts,p.y,!!(o.prof[j+1]&&Math.abs(o.prof[j+1].y-p.y)<1e-6&&o.prof[j+1].k!==p.k),ao);
    if(prev!==null){const idx=byM.get(p.m)||[];byM.set(p.m,idx);
      for(let i=0;i<n;i++){const i2=(i+1)%n,a=prev+i,b=prev+i2,c=inR+i,d=inR+i2;idx.push(a,c,b,b,c,d)}}
    rings.push(inR);prev=outR});
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setAttribute("color",new THREE.Float32BufferAttribute(col,3)); // oclusión ambiental horneada: oscurece donde la carcasa toca la mesa y el fondo del hueco de las teclas
  const all=[];[...byM.keys()].sort((a,b)=>a-b).forEach(m=>{const idx=byM.get(m);g.addGroup(all.length,idx.length,m);all.push(...idx)});g.setIndex(all);return g}
// cizalla de la inclinación: por encima de yT (la parte superior) todo se inclina igual que la placa; por debajo, en proporción
function shearDeck(g,yT,zF,tanA){const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<=0)continue;p.setY(i,y+Math.min(1,y/yT)*(zF-p.getZ(i))*tanA)}p.needsUpdate=true;g.computeVertexNormals()}
// perfil lateral según el diseño: alturas en unidades de tecla (1 u = 19,05 mm)
function caseProfile(edge,B,hF,bvt,well,fl){const P=[],top=hF+bvt,o=(d,y,m,s,ao)=>P.push({k:"o",d,y,m,s:!!s,ao});
  const split=B.seam?Math.min(top-.2,Math.max(.18,(B.split||.42)*hF)):0,mb=B.seam?1:0;
  o(.05,0,mb,false,.45);o(0,.05,mb,false,.72);{const ya=Math.min(.22,B.seam?split-.12:top-.32);if(ya>.08)o(0,ya,mb,false,.95)} // canto inferior achaflanado (más oscuro donde toca la mesa)
  if(B.seam==="groove"){o(0,split-.035,mb);o(.04,split,3);o(0,split+.035,3)}
  else if(B.seam==="scoop"){o(0,split-.09,mb);for(let i=1;i<=5;i++){const t=i/5*Math.PI/2;o(.07*(1-Math.cos(t)),split-.09+.09*Math.sin(t),mb,i<5)} // la base se curva hacia dentro (filete cóncavo)
    o(.075,split+.012,3);o(0,split+.03,0)} // escalón de la carcasa superior
  else if(B.seam==="halo"){o(0,split-.07,1);o(0,split-.07,3);o(0,split+.02,3);o(0,split+.02,0)} // banda de luz entre la base translúcida y la tapa
  const mt=B.seam?0:0;
  if(B.top==="fillet"){const r=Math.min(.24,top*.3);o(0,top-r,mt);for(let i=1;i<=8;i++){const t=i/8*Math.PI/2;o(r*(1-Math.cos(t)),top-r+r*Math.sin(t),mt,i<8)}}
  else if(B.top==="raised"){const r=.12;o(0,top+.06-r,mt);for(let i=1;i<=6;i++){const t=i/6*Math.PI/2;o(r*(1-Math.cos(t)),top+.06-r+r*Math.sin(t),mt,i<6)}
    for(let i=1;i<=6;i++){const t=i/6;o(r+t*.3,top+.06-.06*(1-Math.cos(t*Math.PI))/2,mt,i<6)}} // el marco baja suave hasta la tapa
  else if(edge==="round"){const r=Math.min(.16,top*.25);o(0,top-r,mt);for(let i=1;i<=7;i++){const t=i/7*Math.PI/2;o(r*(1-Math.cos(t)),top-r+r*Math.sin(t),mt,i<7)}}
  else if(edge==="sharp"){o(0,top-.02,mt);o(.02,top,mt)}
  else{const c=edge==="diamond"?.09:.075;o(0,top-c,mt);o(c,top,edge==="diamond"?2:mt);o(c,top,mt)} // chaflán (pulido a diamante si toca)
  P.push({k:"h",d:.05,y:top,m:0});P.push({k:"h",d:0,y:top-.05,m:4});P.push({k:"h",d:0,y:Math.max(.02,hF-well-.004),m:4,ao:.3}); // borde del hueco y pared interior
  return{P,split}}
function polishMat(col){return new THREE.MeshStandardMaterial({color:new THREE.Color(mixHex(col,"#ffffff",.55)),metalness:1,roughness:.1,envMapIntensity:1.25})}
function seamMat(B){if(B.seam!=="halo")return new THREE.MeshStandardMaterial({color:0x0a0a0c,roughness:.7});
  if(st.rgb){const t=rgbTexture();t.wrapS=THREE.RepeatWrapping;t.repeat.set(1/24,1);return new THREE.MeshBasicMaterial({map:t,toneMapped:false})}return new THREE.MeshPhysicalMaterial({color:0xf2f4f7,roughness:.35,transparent:true,opacity:.9,emissive:0xffffff,emissiveIntensity:.08})}
function bottomMat(B,cmat){if(!B.seam)return cmat;
  if(B.bottom==="frost"){const c=new THREE.Color(st.rgb?"#c9c2e8":"#dfe3e8");return new THREE.MeshPhysicalMaterial({color:c,roughness:.5,transparent:true,opacity:.88,clearcoat:.3,clearcoatRoughness:.5,envMapIntensity:.5,emissive:st.rgb?new THREE.Color(rgbAt(.5,.5)):new THREE.Color(0),emissiveIntensity:st.rgb?.18:0})}
  const m=cmat.clone();m.color=new THREE.Color(st.look&&st.look.c2?st.look.c2:st.caseColor);if(st.material==="wood"){m.color=new THREE.Color("#ffffff");m.map=woodTexture(bodyC2())}return m}
/* detalles propios de cada diseño de carcasa (sacados de las fotos y reseñas de cada modelo) */
function taperTube(curve,r0,r1,seg,rad){const g=new THREE.TubeGeometry(curve,seg,1,rad,false),p=g.attributes.position,C=new THREE.Vector3();
  for(let i=0;i<=seg;i++){const t=i/seg,r=r0+(r1-r0)*t;curve.getPointAt(t,C);for(let j=0;j<=rad;j++){const k=i*(rad+1)+j;p.setXYZ(k,C.x+(p.getX(k)-C.x)*r,C.y+(p.getY(k)-C.y)*r,C.z+(p.getZ(k)-C.z)*r)}}
  p.needsUpdate=true;g.computeVertexNormals();return g}
function buildBodyFx(G,deck,d){const B=bodyOf(),fx=B.fx||[];if(!fx.length)return;
  const {cw,cd,pad,padT,hF,backH,bvs,bvt,zF,a,keys,well,W,split,tanA}=d,X=x=>-cw/2+pad+x,Z=z=>-cd/2+padT+z,DZ=z=>(z-zF)/Math.cos(a),has=f=>fx.includes(f);
  const chrome=()=>new THREE.MeshStandardMaterial({color:0xe9ecf1,metalness:1,roughness:.08,envMapIntensity:1.35});
  const ledMat=(u)=>st.rgb?new THREE.MeshBasicMaterial({color:new THREE.Color(rgbAt(u,.5)),toneMapped:false}):new THREE.MeshPhysicalMaterial({color:0x1a1b1f,roughness:.15,clearcoat:1,transparent:true,opacity:.92});
  const topY=z=>hF+bvt+(zF-z)*tanA; // altura de la tapa en una z del mundo
  if(has("frontLed")){ // tira LED en el frontal (Evo80)
    const w=Math.min(cw*.46,8),m=new THREE.Mesh(new THREE.BoxGeometry(w,.045,.03),st.rgb?new THREE.MeshBasicMaterial({map:rgbTexture(),toneMapped:false}):ledMat(.5));
    m.position.set(0,hF*.66,cd/2+bvs+.006);G.add(m)}
  if(has("mirror")){const up=keys.find(k=>k.id==="up"); // acento pulido a espejo con LEDs entre el bloque de navegación y las flechas (Evo80)
    if(up&&!keys.some(k=>!k.dev&&k.y<up.y-.01&&k.y+k.h>up.y-1+.01&&k.x+k.w>up.x-1+.01&&k.x<up.x+2-.01)){
      const g=new THREE.Group(),bar=new THREE.Mesh(new THREE.BoxGeometry(2.7,.06,.62),chrome());bar.castShadow=true;g.add(bar);
      for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.012,20),st.rgb?new THREE.MeshBasicMaterial({color:new THREE.Color(rgbAt((up.x+i)/W,.6)),toneMapped:false}):new THREE.MeshStandardMaterial({color:0x2a2c31,roughness:.3}));l.position.set((i-1)*.6,.036,0);g.add(l)}
      g.position.set(X(up.x+.5),-well+.04,DZ(Z(up.y-.5)));deck.add(g)}}
  if(has("backpiece")){ // trasera aparte con las baterías, en otro color (Evo)
    const w=Math.min(cw*.62,11),dz=.5,h=Math.max(.35,backH*.5),geo=new THREE.ExtrudeGeometry(rrShape(w,dz,.14),{depth:h-.06,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:3,curveSegments:12});
    geo.rotateX(-Math.PI/2);geo.translate(0,.03,0);const m2=caseMaterial();m2.color=new THREE.Color(bodyC2());
    const m=new THREE.Mesh(geo,m2);m.position.set(0,0,-cd/2-bvs-dz/2+.02);m.castShadow=m.receiveShadow=true;G.add(m)}
  if(has("ribs")){ // exoesqueleto de los Mercury: nervios en relieve que nacen abajo y suben ondulando por los laterales y el frontal hasta un anillo
    // pulido que rodea las teclas. Van fundidos con la pared (medio hundidos) y del color de la carcasa con brillo de metal pulido
    const mat=new THREE.MeshPhysicalMaterial({color:new THREE.Color(mixHex(st.caseColor,"#e9edf2",.42)),metalness:1,roughness:.2,clearcoat:.4,clearcoatRoughness:.2,envMapIntensity:1.2}),o=.22,xo=cw/2+bvs-o,zt=-cd/2-bvs+o,zb=cd/2+bvs-o;
    { // anillo sobre la tapa, a media anchura del marco
      const r=.45,pts=[],add=(x,z)=>pts.push(new THREE.Vector3(x,bvt+.006,DZ(z)));
      for(let k=0;k<4;k++){const cx=[xo-r,-(xo-r),-(xo-r),xo-r][k],cz=[zb-r,zb-r,zt+r,zt+r][k];for(let i=0;i<=6;i++){const t=(k+i/6)*Math.PI/2;add(cx+r*Math.cos(t),cz+r*Math.sin(t))}}
      const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),300,.04,10,true),mat);m.scale.y=.55;m.castShadow=true;deck.add(m)}
    // cada nervio es un tubo aplastado contra la pared: queda como un relieve ancho y bajo, medio hundido en la carcasa
    const vein=(pts,r0,r1,ax,w0)=>{const g=taperTube(new THREE.CatmullRomCurve3(pts),r0,r1,140,14),p=g.attributes.position;
      for(let i=0;i<p.count;i++){if(ax==="x")p.setX(i,w0+(p.getX(i)-w0)*.32);else p.setZ(i,w0+(p.getZ(i)-w0)*.32)}p.needsUpdate=true;g.computeVertexNormals();
      const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;G.add(m)};
    for(const sg of[-1,1]){const xw=sg*(cw/2+bvs); // laterales: tres nervios que suben en diagonal ondulando
      [[.08,.9,.2,0],[.3,.66,.16,1.3],[.55,.38,.13,2.4]].forEach(([f0,f1,r0,ph])=>{const pts=[];
        for(let i=0;i<=12;i++){const t=i/12,z=cd/2-.2-(f0+(f1-f0)*t)*(cd-.4),yT=hF+bvt+(zF-z)*tanA;pts.push(new THREE.Vector3(xw,.1+(yT-.28)*Math.pow(t,.85)+.07*Math.sin(t*Math.PI*2+ph),z))}
        vein(pts,r0,.06,"x",xw)})}
    for(const f of[-.34,0,.34]){const x=f*(cw-1),zf=cd/2+bvs,pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new THREE.Vector3(x+.4*Math.sin(t*Math.PI)*(f<0?-1:1),.1+(hF+bvt-.3)*t,zf))}
      vein(pts,.18,.06,"z",zf)}}
  if(has("claws")){ // patas traseras en forma de garra (Mercury K1 Pro): nacen en las esquinas de atrás, se arquean hacia fuera y apoyan la punta en la mesa
    const mat=caseMaterial(),pol=new THREE.MeshPhysicalMaterial({color:new THREE.Color(mixHex(st.caseColor,"#e9edf2",.5)),metalness:1,roughness:.15,clearcoat:.5,envMapIntensity:1.3});
    for(const sg of[-1,1]){const zb=-cd/2-bvs,yb=topY(zb),x0=cw/2+bvs;
      const P=[[x0-.45,yb-.2,zb+.35],[x0+.05,yb+.18,zb-.25],[x0+.45,yb*.62,zb-.85],[x0+.5,.03,zb-1.12]].map(([x,y,z])=>new THREE.Vector3(sg*x,y,z)),cv=new THREE.CatmullRomCurve3(P);
      const leg=new THREE.Mesh(taperTube(cv,.3,.05,120,20),mat);leg.castShadow=leg.receiveShadow=true;G.add(leg);
      const j=new THREE.Mesh(new THREE.TorusGeometry(.28,.05,12,40),pol);j.position.copy(cv.getPointAt(.18));j.lookAt(cv.getPointAt(.24));G.add(j); // articulación
      const toe=new THREE.Mesh(new THREE.ConeGeometry(.07,.16,16),pol);toe.position.copy(P[3]).add(new THREE.Vector3(0,.04,0));toe.rotation.x=Math.PI;G.add(toe)}}
  if(has("dials")){ // diales giratorios (modo y volumen) arriba a la izquierda y LED rojo de encendido (8BitDo)
    const z=DZ(-cd/2+padT*.48),kn=knobTextures(),dm=new THREE.MeshStandardMaterial({color:new THREE.Color(shade(st.caseColor,-.42)),roughness:.5,bumpMap:kn.knurl,bumpScale:.006});
    [[.75,.36],[1.85,.36]].forEach(([x,r])=>{const g=new THREE.Group(),c=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.04,.24,64),dm);c.position.y=.12;c.castShadow=true;g.add(c);
      const cap=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r*.8,.012,48),new THREE.MeshStandardMaterial({color:new THREE.Color(shade(st.caseColor,-.3)),roughness:.35}));cap.position.y=.246;g.add(cap);
      const mk=new THREE.Mesh(new THREE.BoxGeometry(.04,.01,r*.6),new THREE.MeshStandardMaterial({color:0xf2f2f2,roughness:.4}));mk.position.set(0,.255,-r*.45);mk.rotation.y=x>1?-.8:.6;g.add(mk);
      g.position.set(X(x),bvt,z);deck.add(g)});
    for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.1,.3),new THREE.MeshStandardMaterial({color:new THREE.Color(shade(st.caseColor,-.35)),roughness:.45}));b.position.set(X(2.9+i*.68),bvt+.05,z);b.castShadow=true;deck.add(b)}
    const led=new THREE.Mesh(new THREE.SphereGeometry(.075,20,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:0xff2a2a,toneMapped:false}));led.position.set(X(W-.45),bvt,z);deck.add(led);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.1,.018,8,28).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({color:0x3a3b3f,roughness:.4,metalness:.3}));ring.position.set(X(W-.45),bvt+.005,z);deck.add(ring)}
  if(has("sideCuts")){ // ventanas mecanizadas en los raíles laterales (IQUNIX EZ)
    const dark=new THREE.MeshStandardMaterial({color:0x0d0e10,roughness:.85}),rim=new THREE.MeshStandardMaterial({color:new THREE.Color(mixHex(st.caseColor,"#ffffff",.35)),metalness:.9,roughness:.2});
    for(const sg of[-1,1])for(let i=0;i<3;i++){const L=cd*.2,h=Math.min(.22,(split||hF*.45)*.5),zc=cd/2-cd*(.22+i*.28),yc=(split||hF*.45)*.55;
      const s=new THREE.Mesh(new THREE.ShapeGeometry(rrShape(L,h,h/2),12),dark);s.rotation.y=sg*Math.PI/2;s.position.set(sg*(cw/2+bvs+.004),yc,zc);G.add(s);
      const r=new THREE.Mesh(new THREE.ShapeGeometry((()=>{const o=rrShape(L+.05,h+.05,(h+.05)/2);o.holes.push(rrShape(L,h,h/2));return o})(),12),rim);r.rotation.y=sg*Math.PI/2;r.position.set(sg*(cw/2+bvs+.005),yc,zc);G.add(r)}}
  if(has("fcover")){const f=keys.filter(k=>!k.dev&&k.y<.01),nx=keys.filter(k=>!k.dev&&k.y>.5).reduce((m,k)=>Math.min(m,k.y),9); // la tapa de la fila F es otra pieza: junta que cruza la carcasa
    if(f.length&&nx<9){const zl=Z((1+nx)/2),gm=new THREE.MeshStandardMaterial({color:0x08080a,roughness:.8}),th=pad+bvs-.08;
      for(const sg of[-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(th,.006,.022),gm);m.position.set(sg*(cw/2+bvs-th/2),bvt+.002,DZ(zl));deck.add(m);
        const hh=topY(zl)-(split||hF*.4),v=new THREE.Mesh(new THREE.BoxGeometry(.006,hh,.022),gm);v.position.set(sg*(cw/2+bvs+.002),(split||hF*.4)+hh/2,zl);G.add(v)}}}
}
function draw2DBody(p,keys,cw,ch,pad,padT,U){const B=bodyOf(),fx=B.fx||[];
  if(fx.includes("dials")){const cy=padT*.48;[[.75,.36],[1.85,.36]].forEach(([x,r])=>{el("circle",{cx:pad+x*U,cy,r:r*U,fill:shade(st.caseColor,-.42),stroke:"#000","stroke-opacity":.35},p);el("line",{x1:pad+x*U,y1:cy,x2:pad+x*U+r*U*.5,y2:cy-r*U*.5,stroke:"#f2f2f2","stroke-width":2.2,"stroke-linecap":"round"},p)});
    for(let i=0;i<3;i++)el("rect",{x:pad+(2.9+i*.68-.25)*U,y:cy-.15*U,width:.5*U,height:.3*U,rx:4,fill:shade(st.caseColor,-.35)},p);
    el("circle",{cx:pad+(keys.reduce((m,k)=>Math.max(m,k.x+k.w),0)-.45)*U,cy,r:.08*U,fill:"#ff2a2a",stroke:"#ff9a9a","stroke-opacity":.6},p)}
  if(fx.includes("mirror")){const up=keys.find(k=>k.id==="up");if(up&&!keys.some(k=>!k.dev&&k.y<up.y-.01&&k.y+k.h>up.y-1+.01&&k.x+k.w>up.x-1+.01&&k.x<up.x+2-.01)){
    const x=pad+(up.x+.5-1.35)*U,y=padT+(up.y-.5-.31)*U;el("rect",{x,y,width:2.7*U,height:.62*U,rx:5,fill:"url(#mirrorG)",stroke:"#fff","stroke-opacity":.35},p)}}}
function build3D(){
  if(!K3.ok)return;
  // la escena anterior se libera después de dibujar la nueva: así los shaders compilados se reutilizan en vez de recompilarse en cada cambio
  if(K3.group){K3.scene.remove(K3.group);(K3.trash=K3.trash||[]).push(K3.group)}
  const G0=new THREE.Group();K3.group=G0;K3.scene.add(G0);K3.legUsed=new Set();K3.swInst=[];K3.stabG=[];K3.press&&K3.press.clear();
  const G=new THREE.Group();G.position.y=.07;G0.add(G);
  const {keys,W,H}=buildLayout(st.size,st.std==="iso");
  KB_WH=[W,H];const LK=st.look||DEFAULT.look,fl=st.floating,pad=fl?.22:.5,padB=fl?.26:.62,padT=Math.max(st.media?(fl?1.05:1.2):pad,bodyBand()),cw=W+2*pad,cd=H+padT+padB,hF=LK.f?Math.max(.6,Math.min(1.6,LK.f/19.05)):(fl?.7:.9),tanA=Math.tan((LK.a||6)*Math.PI/180),zF=cd/2,well=fl?.03:.36;
  const first=K3.size===undefined;K3.size=cw;
  {const sc=K3.sun.shadow.camera,m=Math.max(cw,cd)/2+2.5;Object.assign(sc,{left:-m,right:m,top:m,bottom:-m});sc.updateProjectionMatrix()}
  G0.add(contactShadow(cw*1.12,cd*1.35));{const cs2=contactShadow(cw*1.01,cd*1.05);cs2.material.opacity=.55;cs2.position.y=.004;G0.add(cs2)}
  const cmat=caseMaterial();
  // marco con hueco para las teclas
  const edge=LK.e==="auto"?(["alu","brass","ecoat"].includes(st.material)?"chamfer":"round"):LK.e;
  const bvt=edge==="round"?.1:edge==="sharp"?.025:.07,bvs=edge==="round"?.09:edge==="sharp"?.025:.07,B=bodyOf();
  const {P:prof,split}=caseProfile(edge,B,hF,bvt,well,fl);
  const fg=sweepShell({W0:cw+2*bvs,D0:cd+2*bvs,R:(edge==="round"||B.top?.5:edge==="sharp"?.14:.32)+bvs,NC:12,prof,
    hole:{x0:-cw/2+pad-.1,x1:-cw/2+pad+W+.1,z0:-cd/2+padT-.1,z1:-cd/2+padT+H+.1,r:.12}});
  shearDeck(fg,Math.max(.02,hF-well-.004),zF,tanA);
  const cmV=cmat.clone();cmV.vertexColors=true;const fmats=[cmV,bottomMat(B,cmV),polishMat(st.caseColor),seamMat(B),cmV];fmats.forEach(m=>m.vertexColors=true);
  const frame=new THREE.Mesh(fg,fmats);frame.castShadow=true;frame.receiveShadow=true;G.add(frame);
  // fondo + placa
  const sw=st.view==="switches";
  const plateCol=sw||MATERIALS[st.material].translucent?"#7d838b":shade(st.caseColor,-.45);
  const pg=new THREE.ExtrudeGeometry(rrShape(cw-.2,cd-.2,.25),{depth:hF-well,bevelEnabled:false});
  pg.rotateX(-Math.PI/2);wedge(pg,hF-well,zF,tanA);
  const trans=!!MATERIALS[st.material].translucent;
  if(!trans){const aoT=plateAO(keys,W,H,cw,cd,pad,padT,plateCol);
    const plate=new THREE.Mesh(pg,[new THREE.MeshStandardMaterial({map:aoT,metalness:sw?.35:.3,roughness:sw?.55:.6,envMapIntensity:.35}),cmat]);
    plate.receiveShadow=true;G.add(plate)}
  else{pg.dispose();const fl=new THREE.ExtrudeGeometry(rrShape(cw-.2,cd-.2,.25),{depth:.08,bevelEnabled:false});fl.rotateX(-Math.PI/2);
    G.add(new THREE.Mesh(fl,cmat))}
  // patas de goma, puerto USB-C y peso trasero
  const footM=new THREE.MeshStandardMaterial({color:0x121214,roughness:.95});
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sz])=>{const f=new THREE.Mesh(new THREE.CylinderGeometry(.24,.26,.07,28),footM);f.position.set(sx*(cw/2-.9),.035,sz*(cd/2-.55));f.castShadow=true;G0.add(f)});
  const backH=hF+cd*tanA;
  buildRear(G,{cw,cd,pad,padT,padB,hF,backH,bvs,tanA});
  // cubierta inclinada donde van las teclas
  const deck=new THREE.Group();const a=Math.atan(tanA);
  deck.position.set(0,hF,zF);deck.rotation.x=a;G.add(deck);
  const ys=[...new Set(keys.map(k=>k.y))].sort((p,q)=>p-q);
  const rowOf=y=>5-(ys.length-1-ys.indexOf(y));
  const cache=new Map(),sideM=new Map();
  const T=st.theme;
  const zc=(-cd/2+padT+H/2-zF)/Math.cos(a);
  if(trans){ // por dentro: placa fina, PCB con pistas y componentes
    const plt=new THREE.Mesh(new THREE.BoxGeometry(W+.18,.05,H+.18),new THREE.MeshStandardMaterial({color:0x9aa0a8,metalness:.85,roughness:.35}));plt.position.set(0,-well-.025,zc);plt.receiveShadow=true;deck.add(plt);
    const pcb=new THREE.Mesh(new THREE.BoxGeometry(W+.1,.06,H+.1),[0,1,2,3,4,5].map(i=>new THREE.MeshStandardMaterial(i===2?{map:pcbTexture(W,H),roughness:.55}:{color:0x0f2a1f,roughness:.6})));pcb.position.set(0,-well-.24,zc);deck.add(pcb);
  }
  if(st.rgb&&!sw){ // brillo RGB bajo las teclas (se ve entre keycaps y a través de carcasas translúcidas)
    const gt=new THREE.CanvasTexture(rgbKeyCanvas(keys,W,H,40));gt.encoding=THREE.sRGBEncoding;
    const glow=new THREE.Mesh(new THREE.PlaneGeometry(W,H).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:gt,transparent:true,opacity:trans?.95:.85,toneMapped:false,depthWrite:false}));
    glow.position.set(0,-well+.012,zc);deck.add(glow);
    if(trans){ // tira LED alrededor del PCB: se ve a través de las paredes
      const lm=new THREE.MeshBasicMaterial({map:rgbTexture(),toneMapped:false});
      [[W+.16,.09,.035,0,(H+.16)/2],[W+.16,.09,.035,0,-(H+.16)/2],[.035,.09,H+.16,(W+.16)/2,0],[.035,.09,H+.16,-(W+.16)/2,0]].forEach(([w,h,d,x,z])=>{
        const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lm);m.position.set(x,-well-.17,zc+z);deck.add(m)});
      const pl=new THREE.PointLight(0xb98cff,.6,cw);pl.position.set(0,.25,0);G.add(pl)}
  }
  { // los switches siempre están: entre keycap y keycap se ve su carcasa (como en un teclado de verdad)
    const cheap=!(sw||trans||fl);
    const hc=HOUSING[st.sw.housing]||"#1d1d1f",clear=hc==="clear";
    const hm=clear&&cheap?new THREE.MeshStandardMaterial({color:0xdde4ec,transparent:true,opacity:.6,roughness:.15,envMapIntensity:.8})
      :clear?new THREE.MeshPhysicalMaterial({color:0xf4f8ff,transmission:.9,thickness:.25,roughness:.12,ior:1.45,transparent:true,opacity:.75,envMapIntensity:.8,clearcoat:.6})
                  :new THREE.MeshPhysicalMaterial({color:new THREE.Color(hc),roughness:.38,clearcoat:.35,clearcoatRoughness:.35,envMapIntensity:.45}); // policarbonato/nylon con algo de brillo
    const clipM=clear?new THREE.MeshStandardMaterial({color:0xb7c0ca,roughness:.35,transparent:true,opacity:.7}):new THREE.MeshPhysicalMaterial({color:new THREE.Color(shade(hc,-.18)),roughness:.45,clearcoat:.2});
    const sm=new THREE.MeshPhysicalMaterial({color:new THREE.Color(st.sw.stem),roughness:.32,clearcoat:.45,clearcoatRoughness:.28,envMapIntensity:.5}); // POM/nylon: algo brillante
    // MX real: carcasa superior de 14 mm con falda recta (donde asoman los cierres laterales) y tejado en chaflán hasta ~11 mm,
    // ranura rectangular del stem, ventana del LED al norte, stem con cuerpo de cantos redondeados y la cruz MX (4 mm, brazos 1,17/1,31 mm)
    const KG=(k,f)=>{const C=K3.geoC||(K3.geoC=new Map());if(!C.has(k)){const g=f();g.userData.keep=1;C.set(k,g)}return C.get(k)}; // geometrías fijas: se crean una vez y se reutilizan en cada reconstrucción
    const RP=(w,d,r)=>roundPoly(rectPoly(w,d),r,6,2);
    const hSkirt=KG("hSkirt",()=>{const g=buildCap(RP(.735,.735,.03),RP(.735,.735,.03),[0,0],.165,0,0,false).geo;g.clearGroups();return g});
    const hRoof=KG("hRoof",()=>{const g=buildCap(RP(.735,.735,.03),RP(.575,.6,.07),[0,0],.135,0,0,false).geo;g.clearGroups();return g});
    const holeG=KG("hole",()=>new THREE.PlaneGeometry(.74,.74).rotateX(-Math.PI/2)),holeM=new THREE.MeshStandardMaterial({color:0x17171a,roughness:.9});
    const ext=(shape,depth,bev)=>new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:2,curveSegments:4}).rotateX(-Math.PI/2);
    const rrShape=(w,d,r)=>{const sh=new THREE.Shape(),x=-w/2,y=-d/2;sh.moveTo(x+r,y);sh.lineTo(x+w-r,y);sh.quadraticCurveTo(x+w,y,x+w,y+r);sh.lineTo(x+w,y+d-r);sh.quadraticCurveTo(x+w,y+d,x+w-r,y+d);sh.lineTo(x+r,y+d);sh.quadraticCurveTo(x,y+d,x,y+d-r);sh.lineTo(x,y+r);sh.quadraticCurveTo(x,y,x+r,y);return sh};
    const crossG=KG("cross",()=>{const a=.105,t1=.0307,t2=.0344,sh=new THREE.Shape();[[-a,-t1],[-t2,-t1],[-t2,-a],[t2,-a],[t2,-t1],[a,-t1],[a,t1],[t2,t1],[t2,a],[-t2,a],[-t2,t1],[-a,t1]].forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));return ext(sh,.115,.006)});
    const stemG=KG("stem",()=>ext(rrShape(.27,.2,.03),.13,.009));
    const slotG=KG("slot",()=>ext(rrShape(.33,.27,.035),.004,.002)),slotM=new THREE.MeshStandardMaterial({color:clear?0x8f98a3:new THREE.Color(shade(hc,-.5)),roughness:.7,transparent:clear,opacity:clear?.5:1});
    const ledG=KG("led",()=>ext(rrShape(.21,.08,.012),.004,.002)),ledM=clear?new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:.6,roughness:.1,transparent:true,opacity:.6}):new THREE.MeshPhysicalMaterial({color:0xe9edf2,roughness:.55,transparent:true,opacity:.85,envMapIntensity:.3}); // ventana esmerilada del LED
    const winG=KG("win",()=>new THREE.BoxGeometry(.012,.07,.2)),winM=new THREE.MeshStandardMaterial({color:0x0b0b0d,roughness:.9}); // hueco del cierre en la falda
    const clipG=KG("clip",()=>new THREE.BoxGeometry(.026,.06,.15));
    const springG=KG("spring",()=>{const sp=[];for(let i=0;i<=150;i++){const t=i/150,an=t*Math.PI*2*7,r=i<10||i>140?.09:.097;sp.push(new THREE.Vector3(Math.cos(an)*r,.03+t*.235,Math.sin(an)*r))}return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sp),300,.0075,6,false)}),springM=new THREE.MeshStandardMaterial({color:/gold|oro|dorad/i.test(st.sw.note||"")?0xd8b45a:0xc9ccd2,metalness:1,roughness:.28});
    // stabs tipo Cherry: carcasa de ~6,5 × 12 mm con el slider a la altura del stem de la tecla, cruz MX arriba,
    // y el alambre en "U" con las puntas dobladas que entran en el slider; la barra pasa por detrás (norte), por las pinzas traseras
    const stabHM=new THREE.MeshPhysicalMaterial({color:0x1b1b1f,roughness:.4,clearcoat:.35,clearcoatRoughness:.35}),slidM=new THREE.MeshPhysicalMaterial({color:0xeeeef0,roughness:.34,clearcoat:.3,clearcoatRoughness:.3}),
          wireM=new THREE.MeshStandardMaterial({color:/gold|oro/i.test((stabProd()||{}).n||"")?0xd8b45a:0xd6d9de,metalness:1,roughness:.2}),screwM=new THREE.MeshStandardMaterial({color:0xb9bdc4,metalness:1,roughness:.3}),darkM=new THREE.MeshStandardMaterial({color:0x050506,roughness:.85});
    const stabBody=KG("stabBody",()=>{const g=buildCap(RP(.34,.64,.04),RP(.3,.6,.055),[0,0],.19,0,0,false).geo;g.clearGroups();return g});
    const stabSlot=KG("stabSlot",()=>ext(rrShape(.15,.15,.02),.004,.002)),stabNub=KG("stabNub",()=>new THREE.CylinderGeometry(.03,.03,.006,16)),stabEar=KG("stabEar",()=>new THREE.BoxGeometry(.4,.022,.7)),stabHole=KG("stabHole",()=>new THREE.PlaneGeometry(.38,.72).rotateX(-Math.PI/2)),screwG=KG("screw",()=>new THREE.CylinderGeometry(.045,.045,.025,20));
    const slidG=h=>KG("slid"+h.toFixed(4),()=>ext(rrShape(.12,.12,.018),h,.008));
    const wirePath=(P,r)=>{const cp=new THREE.CurvePath();let prev=P[0];for(let i=1;i<P.length-1;i++){const a=P[i-1],bb=P[i],c=P[i+1],d1=bb.clone().sub(a),d2=c.clone().sub(bb),rr=Math.min(r,d1.length()/2,d2.length()/2);
        const p0=bb.clone().addScaledVector(d1.normalize(),-rr),p1=bb.clone().addScaledVector(d2.normalize(),rr);cp.add(new THREE.LineCurve3(prev,p0));cp.add(new THREE.QuadraticBezierCurve3(p0,bb,p1));prev=p1}
      cp.add(new THREE.LineCurve3(prev,P[P.length-1]));return cp};
    const pos=[];K3.swIdx={};
    for(const k of keys){if(k.dev)continue;
      let cx=-cw/2+pad+k.x+k.w/2,cz=-cd/2+padT+k.y+k.h/2;if(k.iso){cx=-cw/2+pad+k.x+.875;cz=-cd/2+padT+k.y+1}
      K3.swIdx[k.id]=pos.length;pos.push([cx,(cz-zF)/Math.cos(a),k]);
      if(!k.iso&&(k.w>=2||k.h>=2)){const off=k.w>=6?2.62:.62,sg=new THREE.Group(),plateM=st.stab==="plate",y0=plateM?.02:-.05;
        sg.position.set(cx,-well,(cz-zF)/Math.cos(a));if(k.h>=2)sg.rotation.y=Math.PI/2;sg.userData.stab=k.id;deck.add(sg);K3.stabG.push(sg);
        const ht=y0+.19,sh=.47-(ht-.05),ys=ht-.02; // el slider sube hasta la altura del stem del switch: la keycap apoya en los tres a la vez
        for(const q of[-1,1]){const x=q*off;
          if(sw){const ho=new THREE.Mesh(stabHole,holeM);ho.position.set(x,.003,-.04);sg.add(ho)} // hueco del stab en la placa
          const hb=new THREE.Mesh(stabBody,stabHM);hb.position.set(x,y0,-.04);hb.castShadow=true;sg.add(hb);
          const slot=new THREE.Mesh(stabSlot,darkM);slot.position.set(x,ht+.001,0);sg.add(slot);
          const nub=new THREE.Mesh(stabNub,darkM);nub.position.set(x,ht+.003,-.27);sg.add(nub); // agujero del inserto / remache trasero
          const sl=new THREE.Mesh(slidG(sh),slidM);sl.position.set(x,ht-.05,0);sl.castShadow=true;sl.userData.mv=1;sg.add(sl); // slider
          const cr=new THREE.Mesh(crossG,slidM);cr.position.set(x,ht-.05+sh,0);cr.userData.mv=1;sg.add(cr);
          if(plateM){const ear=new THREE.Mesh(stabEar,stabHM);ear.position.set(x,y0+.011,-.04);sg.add(ear)} // pestañas que agarran la placa
          if(st.stab==="screw"){const sc=new THREE.Mesh(screwG,screwM);sc.position.set(x,-.02,.2);sg.add(sc)} // tornillo (se ve por el hueco de la placa)
        }
        const wy=plateM?y0+.045:-.035,L=off+.1,T=off-.02,wp=[[-T,ys,.0],[-L,ys,.0],[-L,wy,-.3],[L,wy,-.3],[L,ys,.0],[T,ys,.0]].map(([x,y,z])=>new THREE.Vector3(x,y,z));
        const wire=new THREE.Mesh(KG(`wire${off}|${plateM}`,()=>new THREE.TubeGeometry(wirePath(wp,.06),Math.round(60+off*40),.016,10,false)),wireM);wire.castShadow=true;sg.add(wire)}}
    const M4=new THREE.Matrix4(),Qz=new THREE.Quaternion(),Pv=new THREE.Vector3(),S1=new THREE.Vector3(1,1,1),ZA=new THREE.Vector3(0,0,1);
    // cada pieza guarda el centro del switch y su desplazamiento: el montaje y la pulsación mueven el switch entero como una unidad
    const inst=(geo,mat,parts,shadow,mv)=>{const im=new THREE.InstancedMesh(geo,mat,pos.length*parts.length),items=[];let n=0;
      for(const [x,z] of pos)for(const [ox,oy,oz,rz] of parts){items.push({x,y:-well,z,ox,oy,oz,rz:rz||0});Qz.setFromAxisAngle(ZA,rz||0);Pv.set(x+ox,-well+oy,z+oz);M4.compose(Pv,Qz,S1);im.setMatrixAt(n++,M4)}
      im.instanceMatrix.needsUpdate=true;im.castShadow=!!shadow;im.receiveShadow=true;im.userData.items=items;im.userData.np=parts.length;im.userData.mv=mv||0;deck.add(im);K3.swInst.push(im);return im};
    if(sw){inst(holeG,holeM,[[0,.003,0]]);K3.swInst.pop()} // los huecos de la placa no se "montan"
    inst(hSkirt,hm,[[0,0,0]],true);inst(hRoof,hm,[[0,.165,0]],true);
    inst(winG,winM,[[-.3685,.07,0],[.3685,.07,0]]);
    inst(clipG,clipM,[[-.376,.065,0,-.22],[.376,.065,0,.22]]);
    if(clear&&!cheap)inst(springG,springM,[[0,0,0]],false,2);
    inst(slotG,slotM,[[0,.3,.01]]);
    inst(ledG,ledM,[[0,.3,-.205]]);
    inst(stemG,sm,[[0,.272,.01]],sw,1);
    inst(crossG,sm,[[0,.41,.01]],sw,1);
  }
  if(!sw){
    for(const k of keys){
      if(k.dev)continue;
      const row=rowOf(k.y),ck=[k.iso?"iso":k.w,k.h,row].join("|");
      if(!cache.has(ck))cache.set(ck,capGeo(k,row));
      const cg=cache.get(ck),{cap,leg}=capColors(k),ov=st.keyOv[k.id],art=ov&&loadArtImg(artById(ov.art));
      const lc=art?leg:legColor(k,leg),tx=legendTextureC(k,cap,lc,cg,art),abs=st.capMat==="ABS";
      const resinKey=art&&!art.print,clearResin=resinKey&&!art.img; // los artisans de diseño: resina transparente con el dibujo dentro
      const top=clearResin?new THREE.MeshPhysicalMaterial({color:new THREE.Color(mixHex(cap,"#ffffff",.45)),transparent:true,opacity:.19,roughness:.02,clearcoat:1,clearcoatRoughness:.01,ior:1.52,specularIntensity:1,envMapIntensity:1.7,depthWrite:false}) // resina transparente: deja ver el interior y brilla en los cantos
        :resinKey?new THREE.MeshPhysicalMaterial({map:tx,roughness:.1,clearcoat:1,clearcoatRoughness:.03,ior:1.5,specularIntensity:1,envMapIntensity:.95,vertexColors:true}) // artisan: keycap entera de resina pulida
                            :new THREE.MeshPhysicalMaterial(abs?{map:tx,roughness:.42,metalness:0,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.38*(1-.5*lum(cap)),vertexColors:true}
        :{map:tx,roughness:.74,metalness:0,envMapIntensity:.32*(1-.5*lum(cap)),bumpMap:pbtNoise(),bumpScale:.0022,sheen:.06+.4*(1-lum(cap)),sheenRoughness:.75,sheenColor:new THREE.Color(shade(cap,.35)),vertexColors:true}); // PBT: grano fino y brillo aterciopelado en los cantos
      let sideOverride=clearResin?top:resinKey?new THREE.MeshPhysicalMaterial({color:new THREE.Color(shade(cap,-.1)),roughness:.1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.95,vertexColors:true}):null;
      if(st.capMat==="PUD"||st.capMat==="JEL"){const glowC=st.rgb?new THREE.Color(rgbAt((k.x+(k.w||1)/2)/KB_WH[0],(k.y+(k.h||1)/2)/KB_WH[1])):null;
        if(st.capMat==="JEL"){Object.assign(top,{transparent:true,opacity:.72,roughness:.18,envMapIntensity:.6});if(glowC){top.emissive=glowC;top.emissiveIntensity=.35}}
        sideOverride=new THREE.MeshStandardMaterial({color:new THREE.Color(st.capMat==="PUD"?"#f1f3f5":shade(cap,-.04)),transparent:true,opacity:st.capMat==="PUD"?.78:.62,roughness:.22,metalness:0,envMapIntensity:.5,vertexColors:true});
        if(glowC){sideOverride.emissive=glowC;sideOverride.emissiveIntensity=st.capMat==="PUD"?.55:.4}}
      if(!art&&lc!==leg&&lum(cap)<=.6){top.emissive=new THREE.Color(0xffffff);top.emissiveMap=legendTextureC(k,"#000000",lc,cg,null);top.emissiveIntensity=.9}
      const sk=shade(cap,-.06)+(abs?"a":"");if(!sideM.has(sk))sideM.set(sk,new THREE.MeshPhysicalMaterial(Object.assign({color:new THREE.Color(shade(cap,-.06)),roughness:abs?.46:.78,metalness:0,envMapIntensity:(abs?.38:.32)*(1-.5*lum(cap)),vertexColors:true},abs?{clearcoat:.3,clearcoatRoughness:.35}:{bumpMap:pbtNoise(),bumpScale:.0022,sheen:.06+.4*(1-lum(cap)),sheenRoughness:.75,sheenColor:new THREE.Color(shade(cap,.3))})));
      const side=sideM.get(sk);
      const m=new THREE.Mesh(cg.geo,[top,sideOverride||side]);if(st.capMat==="JEL")m.castShadow=false;
      if(clearResin){m.renderOrder=3;m.castShadow=false;
        let sd=0;for(const ch of k.id)sd=(sd*31+ch.charCodeAt(0))%9973;
        const H0=cg.topY,bw=k.iso?1.2:k.w-.07,bd=k.iso?.9:k.h-.07,tw=cg.topW,td=k.iso?cg.isoTopD:cg.topD,cz0=k.iso?-.45:0,cx0=k.iso?.12:0;
        const cms=[0,1,2].map(j=>{const t=new THREE.CanvasTexture(resinCloud(cap,sd+1+j*97,k.iso?1.25:k.w,k.iso?1:k.h));t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
          return new THREE.MeshStandardMaterial({map:t,transparent:true,opacity:j?.55:.9,depthWrite:false,side:THREE.DoubleSide,roughness:.3,envMapIntensity:.5})});
        // humo en muchas capas finas a distintas alturas: volumen continuo (como la resina vertida en varias tandas)
        [.05,.11,.17,.23,.29,.35].forEach((t,i)=>{const w=bw+(tw-bw)*t,d=bd+(td-bd)*t,pl=new THREE.Mesh(new THREE.PlaneGeometry(w*.95,d*.95).rotateX(-Math.PI/2),cms[i%3]);
          pl.position.set(cx0,H0*t,cz0+(cg.c[1]-cz0)*t);pl.rotation.y=i%2?Math.PI:0;pl.renderOrder=1;m.add(pl)});
        addArt3D(m,art,cg,true)}
      else if(art&&!art.img&&!art.print)addArt3D(m,art,cg);
      if(!art&&st.legendPos==="front"){const fl2=frontLegend(k,cg,lc,lc!==leg&&lum(cap)<=.6);if(fl2)m.add(fl2)}
      const cx=-cw/2+pad+k.x+(k.iso?.75:k.w/2),cz=-cd/2+padT+k.y+(k.iso?1:k.h/2);
      { // ninguna tecla real queda perfectamente alineada: holgura del stem de ±0,1 mm y ±0,2°
        let hsh=0;for(const ch of k.id)hsh=(hsh*31+ch.charCodeAt(0))|0;const rr=n=>((Math.sin(hsh*12.9898+n*78.233)*43758.5453)%1+1)%1-.5;
        m.rotation.y=rr(1)*.007;m.rotation.z=rr(2)*.005;m.rotation.x=rr(3)*.004;
        m.position.set(cx+rr(4)*.006,-well+.33+rr(5)*.004,(cz-zF)/Math.cos(a)+rr(6)*.006)}
      if(!clearResin)m.castShadow=true;m.receiveShadow=true;m.userData.kid=k.id;deck.add(m);
    }
  }
  if(st.media){ // botones multimedia y rueda de volumen moleteada
    const zt=(-cd/2+padT*.45-zF)/Math.cos(a),xr=cw/2-pad-.55,dk=new THREE.MeshStandardMaterial({color:lum(st.caseColor)>.55?0x2a2b2f:0x101012,roughness:.45,metalness:.2});
    const ft=bvt+.01; // la tapa del marco queda un pelín por encima del plano de las teclas (bisel)
    for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.44,.13,.26),dk);b.position.set(xr-.95-i*.62,ft+.03,zt);b.castShadow=true;deck.add(b)}
    const r=.27,cyl=new THREE.CylinderGeometry(r,r,.62,72,1),pp=cyl.attributes.position;
    for(let i=0;i<pp.count;i++){const x=pp.getX(i),z=pp.getZ(i),rr=Math.hypot(x,z);if(rr>r*.99){const f=Math.cos(Math.atan2(z,x)*36)>0?1:.94;pp.setX(i,x*f);pp.setZ(i,z*f)}}
    cyl.computeVertexNormals();cyl.rotateZ(Math.PI/2);
    const roll=new THREE.Mesh(cyl,new THREE.MeshStandardMaterial({color:0x8a8e95,metalness:.9,roughness:.3,envMapIntensity:1}));roll.position.set(xr,ft+.06,zt);roll.castShadow=true;deck.add(roll);
    const slot=new THREE.Mesh(new THREE.BoxGeometry(.72,.02,.62),new THREE.MeshStandardMaterial({color:0x050506,roughness:.9}));slot.position.set(xr,ft+.004,zt);deck.add(slot)}
  if(st.sideLight&&bodyOf().seam!=="halo"){for(const sg of[-1,1]){const col=st.rgb?rgbAt(sg>0?1:0,.5):"#d9dce2";
    const m=new THREE.Mesh(new THREE.BoxGeometry(.05,.16,cd*.62),st.rgb?new THREE.MeshBasicMaterial({color:new THREE.Color(col),toneMapped:false}):new THREE.MeshStandardMaterial({color:0xd9dce2,roughness:.3,transparent:true,opacity:.7}));
    m.position.set(sg*(cw/2+bvs+.005),hF*.42,0);G.add(m)}}
  if(st.wrist){const wc=wristColor(),wd=1.75,wh=.42,ws=rrShape(cw-.4,wd,.45);
    const wg=new THREE.ExtrudeGeometry(ws,{depth:wh-.16,bevelEnabled:true,bevelThickness:.08,bevelSize:.12,bevelSegments:6,curveSegments:20});
    wg.rotateX(-Math.PI/2);wg.translate(0,.08,0);
    const wr=new THREE.Mesh(wg,new THREE.MeshStandardMaterial({color:new THREE.Color(wc),roughness:.9,metalness:0,envMapIntensity:.3*(1-.5*lum(wc))}));
    wr.position.set(0,-.07,cd/2+bvs+.3+wd/2);wr.castShadow=true;wr.receiveShadow=true;G.add(wr);
    const sh2=contactShadow((cw-.4)*1.1,wd*1.6);sh2.position.z=cd/2+bvs+.3+wd/2;G0.add(sh2)}
  buildBadge(G,deck,{cw,cd,pad,padT,padB,hF,backH,bvs,bvt,zF,a,keys,well});
  buildBodyFx(G,deck,{cw,cd,pad,padT,hF,backH,bvs,bvt,zF,a,keys,well,W,split,tanA});
  if(st.size==="98s"&&scrMode()==="top"){const tv=new THREE.Group(),z=-cd/2+.12,y0=hF+(zF-z)*tanA;
    const body=new THREE.Mesh(new THREE.BoxGeometry(2.7,1.65,.7),new THREE.MeshStandardMaterial({color:0x5a3d2b,roughness:.55}));body.position.y=.82;body.castShadow=true;tv.add(body);
    const cv=document.createElement("canvas");cv.width=440;cv.height=260;drawScreen(cv);const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;K3.tvTex={tx,cv};
    const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.25,1.3),new THREE.MeshBasicMaterial({map:tx,toneMapped:false}));scr.position.set(0,.84,.352);tv.add(scr);
    tv.position.set(-cw/2+pad+1.6,y0,z);G.add(tv)}
  K3.screenTex=null;
  for(const k of keys){if(!k.dev)continue;
    const cx=-cw/2+pad+k.x+k.w/2,cz=-cd/2+padT+k.y+k.h/2,g=new THREE.Group();g.position.set(cx,bvt,(cz-zF)/Math.cos(a));deck.add(g);
    { // la carcasa cubre el hueco de la rueda/pantalla: sale de la tapa, como en los teclados de verdad
      const eL=k.x<=.01?.14:.03,eR=k.x+k.w>=W-.01?.14:.03,eT=k.y<=.01?.14:.03,eB=k.y+k.h>=H-.01?.14:.03;
      const fill=new THREE.Mesh(new THREE.BoxGeometry(k.w+eL+eR,well+bvt,k.h+eT+eB),cmat);fill.position.set(cx+(eR-eL)/2,(bvt-well)/2,(cz+(eB-eT)/2-zF)/Math.cos(a));fill.receiveShadow=true;deck.add(fill)}
    if(k.id==="screen"){
      const bw=k.w-.1,bd=k.h-.14,bh=.3;
      const bez=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),new THREE.MeshStandardMaterial({color:0x0b0b0e,roughness:.35,metalness:.2}));bez.position.y=bh/2;bez.castShadow=true;g.add(bez);
      const cv=document.createElement("canvas");cv.width=Math.round((bw-.12)*220);cv.height=Math.round((bd-.12)*220);drawScreen(cv);
      const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;K3.screenTex={tx,cv};
      const scr=new THREE.Mesh(new THREE.PlaneGeometry(bw-.12,bd-.12).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:tx,toneMapped:false}));scr.position.y=bh+.002;g.add(scr);
      const glass=new THREE.Mesh(new THREE.PlaneGeometry(bw-.04,bd-.04).rotateX(-Math.PI/2),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.08,roughness:.05,clearcoat:1,envMapIntensity:1}));glass.position.y=bh+.006;g.add(glass);
    }else{
      // rueda mecanizada: cuerpo liso con moleteado fino (solo relieve, sin dientes), chaflán pulido y tapa cepillada en círculos
      const mc=new THREE.Color(lum(st.caseColor)<.18?"#9fa3aa":shade(st.caseColor,.1)),r=.36,hK=.5;
      const kn=knobTextures();
      const side=new THREE.Mesh(new THREE.CylinderGeometry(r,r,hK-.04,128,1,true),new THREE.MeshStandardMaterial({color:mc,metalness:1,roughness:.36,bumpMap:kn.knurl,bumpScale:.005,envMapIntensity:.9}));
      side.position.y=.02+(hK-.04)/2;side.castShadow=true;g.add(side);
      const prof=[[r,0],[r,.004],[r-.04,.04],[0,.04]].map(([x,y])=>new THREE.Vector2(x,y)); // chaflán pulido continuo con el cuerpo
      const ch=new THREE.Mesh(new THREE.LatheGeometry(prof,128),new THREE.MeshStandardMaterial({color:mc,metalness:1,roughness:.12,envMapIntensity:1.1}));ch.position.y=.02+hK-.04;g.add(ch);
      const top=new THREE.Mesh(new THREE.CircleGeometry(r-.04,96).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:mc,metalness:1,roughness:.28,map:kn.brushed,envMapIntensity:.9}));top.position.y=.02+hK+.001;g.add(top);
      const mark=new THREE.Mesh(new THREE.BoxGeometry(.028,.006,.11),new THREE.MeshStandardMaterial({color:0x2a2b2f,roughness:.5}));mark.position.set(0,.02+hK+.004,-r*.55);g.add(mark);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(r+.012,.012,10,96).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({color:0x0c0c0e,roughness:.6}));ring.position.y=.012;g.add(ring); // junta oscura en la base
    }
  }
  const sizeKey=st.size+st.std;K3.dims={w:cw,d:cd,h:hF+cd*tanA+.9};G.updateMatrixWorld(true);
  const nb=new THREE.Box3().setFromObject(G),ob=K3.box;
  const changed=!ob||nb.min.distanceTo(ob.min)+nb.max.distanceTo(ob.max)>.05;
  const kp=!first&&changed&&!K3.autoFrame&&!K3.refit&&K3.lastSize===sizeKey?camKeep():null;
  K3.box=nb;
  if(first){K3.cam.position.copy(camPos("iso"));K3.ctl.target.copy(camTarget());K3.ctl.update()}
  else if(K3.refit||K3.lastSize!==sizeKey)camTo(K3.autoFrame||K3.refit?K3.view:"iso"); // preset nuevo o tamaño nuevo: reencuadra
  else if(changed){if(K3.autoFrame)camTo(K3.view);else if(kp)camRestore(kp,true)} // reposamuñecas, multimedia…: que siga cabiendo
  K3.refit=false;K3.lastSize=sizeKey;
  K3.r.shadowMap.needsUpdate=true;K3.dirty=true;
}
function export3D(){
  const pr0=K3.r.getPixelRatio(),cvs=K3.r.domElement,cw0=cvs.clientWidth,ch0=cvs.clientHeight;
  {const mx=Math.min(8192,K3.r.capabilities.maxTextureSize||8192);K3.r.setPixelRatio(Math.max(pr0,Math.min(3.5,Math.sqrt(24e6/(cw0*ch0)),mx/Math.max(cw0,ch0))))} // PNG a mayor resolución (hasta ~24 Mpx, dentro de lo que aguante la GPU)
  K3.r.shadowMap.needsUpdate=true;K3.r.render(K3.scene,K3.cam);
  setTimeout(()=>{K3.r.setPixelRatio(pr0);K3.dirty=true},0);
  const src=K3.r.domElement,sc=src.width/src.clientWidth||1,n=keyCount(buildLayout(st.size,st.std==="iso").keys);
  const items=specItems(n).map(([k,v,c])=>[I18N.T(k),I18N.T(v),c]),head=90*sc,W=src.width,colW=(W-100*sc)/3;
  const cv=document.createElement("canvas");const c=cv.getContext("2d");
  c.font=`600 ${16*sc}px ${FONT}`;const wr=items.map(([,v,col])=>wrapLines(c,v,colW-24*sc-(col?18*sc:0),3)),rowH=[];
  wr.forEach((l,i)=>{const r=Math.floor(i/3);rowH[r]=Math.max(rowH[r]||0,(31+l.length*21)*sc)});
  const rowY=rowH.reduce((a,h)=>(a.push(a[a.length-1]+h),a),[0]),foot=40*sc+rowY[rowY.length-1],H=src.height+head+foot;
  cv.width=W;cv.height=H;
  const [,c1,c2]=BGS[st.bg],dark=lum(c1)<.5,fg=dark?"#f2f2f4":"#18181a",mut=dark?"#a3a5ad":"#5d5d63";
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,c1);gr.addColorStop(1,c2);c.fillStyle=gr;c.fillRect(0,0,W,H);
  c.fillStyle=fg;c.font=(document.fonts&&document.fonts.check("600 30px 'Bricolage Grotesque'"))?`600 ${32*sc}px 'Bricolage Grotesque',${FONT}`:`700 ${30*sc}px ${FONT}`;c.fillText(st.name||I18N.T("Mi teclado"),50*sc,58*sc);
  c.fillStyle=mut;c.font=`600 ${14*sc}px ${FONT}`;c.textAlign="right";c.fillText("KeebLab",W-50*sc,58*sc);c.textAlign="left";
  c.drawImage(src,0,head);
  items.forEach(([k,v,col],i)=>{const x=50*sc+(i%3)*colW,y=head+src.height+30*sc+rowY[Math.floor(i/3)];
    c.fillStyle=mut;c.font=`600 ${11*sc}px ${FONT}`;c.fillText(k.toUpperCase(),x,y);
    let tx=x;if(col){c.fillStyle=col;c.beginPath();c.arc(x+6*sc,y+15*sc,6*sc,0,Math.PI*2);c.fill();tx+=18*sc}
    c.fillStyle=fg;c.font=`600 ${16*sc}px ${FONT}`;wr[i].forEach((l,j)=>c.fillText(l,tx,y+(21+j*21)*sc))});
  cv.toBlob(b=>{if(!b)return toast("No se pudo generar la imagen");const a=document.createElement("a");a.href=URL.createObjectURL(b);
    a.download=((st.name||"teclado").replace(/[^\w\-áéíóúñ ]+/gi,"").trim().replace(/\s+/g,"-")||"teclado")+"-3d.png";
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("PNG 3D exportado")},"image/png");
}

/* ============ render principal ============ */
let RS=0,RSskip=true;
function renderSoon(skip){RSskip=RSskip&&!!skip;if(RS)return;RS=requestAnimationFrame(()=>{RS=0;const s2=RSskip;RSskip=true;render.inRaf=true;try{render(s2)}finally{render.inRaf=false}})}
function render(skipInputs){
  const ev=window.event;
  if(ev&&ev.type==="input"&&!render.inRaf)return renderSoon(skipInputs); // un solo render por fotograma mientras arrastras
  if(RS){cancelAnimationFrame(RS);RS=0;skipInputs=skipInputs&&RSskip;RSskip=true}
  let n;
  if(st.mode==="3d"){const L=buildLayout(st.size,st.std==="iso");KB_WH=[L.W,L.H];n=keyCount(L.keys);render.kbStale=true} // el SVG está oculto: se dibuja al volver a 2D
  else{n=renderKeyboard();render.kbStale=false}
  renderSpec(n);
  ["size","std","lang","kana","legendPos","spaceColor","view","mode","screen","legStyle","capMat","stab"].forEach(id=>setPressed($("#"+id),st[id]));
  {const sel=$("#stabModel"),kit=st.kit&&kitByName(st.kit),incl=kit&&kit.stab.inc===true;
   sel.innerHTML=`<option value="">${incl?"Los que trae el kit":"Genéricos ("+STABS[st.stab].c.toLowerCase()+") ≈ "+fmtE(STAB_EUR[st.stab])}</option>`+STAB_PROD.filter(p=>p.t===st.stab).map(p=>`<option value="${p.id}">${p.n} · ${p.ex?"":"~"}${fmtE(p.eur)}</option>`).join("");
   sel.value=st.stabModel||"";const pm=stabProd();
   $("#stabHint").textContent=`${STABS[st.stab].d} Este layout lleva: ${stabLine()}.${pm?` ${pm.n}: ${pm.note}${pm.lube?" Vienen lubricados.":""}`:""}`;}
  $("#rgbRow").style.display=st.rgb?"":"none";
  $("#platHint").textContent={mx:"Admite switches mecánicos MX de 3/5 pines. Los magnéticos no funcionan aquí.",he:"Solo switches magnéticos (Hall effect): los mecánicos no se detectan en este PCB.",optical:"PCB óptico propietario: solo valen los switches de serie de la marca.",ec:"Capacitivo: solo switches EC."}[st.plat]+(swCompat(st.sw)?"":" ⚠ El switch actual no es compatible.");
  if(render.lastPlat!==st.plat){render.lastPlat=st.plat;renderSwList()}
  setPressed($("#gradDir"),st.grad.dir);setPressed($("#gradLeg"),st.grad.leg);
  $("#screenBox").hidden=!hasScreen();
  const is3=st.mode==="3d";
  $("#kb").style.display=is3?"none":"";$("#three").hidden=!is3;$("#ctl3d").hidden=!is3;
  if(is3){schedule3D()}else{stop3D();if(K3.cmp){K3.cmp=null;cmpBanner()}}
  $("#caseSw").querySelectorAll(".sw").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c.toLowerCase()===st.caseColor.toLowerCase())));
  $("#themes").querySelectorAll(".theme").forEach(b=>{const pk=packList(b.dataset.g)[+b.dataset.i];b.setAttribute("aria-pressed",String(!!pk&&pk[0]===st.themeName))});
  $("#pCount").textContent=customCount()?`${customCount()} teclas custom en este layout`:"";
  renderProfPrev();
  if(!skipInputs){
    $("#name").value=st.name;$("#material").value=st.material;$("#caseColor").value=st.caseColor;$("#profile").value=st.profile;$("#bg").value=String(st.bg);
    document.querySelectorAll("input[data-c]").forEach(i=>i.value=st.theme[i.dataset.c]);
    cpSync();
    ["accEsc","accEnter","accArrows","rgb","floating","media","sideLight","wrist"].forEach(id=>$("#"+id).checked=!!st[id]);
    $("#rgbMode").value=st.rgbMode;$("#rgbColor").value=st.rgbColor;$("#plat").value=st.plat;
    $("#gradOn").checked=st.grad.on;$("#gradC1").value=st.grad.c1;$("#gradC2").value=st.grad.c2;$("#gradC3on").checked=!!st.grad.c3;$("#gradC3").value=st.grad.c3||"#ffffff";
    $("#patId").value=st.pat.id;$("#patCol").value=st.pat.col;$("#patOp").value=st.pat.op;
    document.querySelectorAll("[data-l]").forEach(e=>{const v=st.look[e.dataset.l];e.value=e.dataset.l==="c2"?(v||bodyC2()):(e.dataset.l==="f"||e.dataset.l==="a")?(v||""):String(v)});
  }
  const hint={es:{iso:"Distribución española estándar (con Ñ, Ç y tecla < >).",ansi:"Español en ANSI: poco común, la Ç va en la tecla de la barra y no hay tecla < >."},
              en:{iso:"Inglés UK (ISO): Enter en L invertida, £ en el 3 y tecla \\ junto al Shift.",ansi:"Inglés US (ANSI): el layout más común en teclados custom."}};
  $("#kanaColRow").style.display=st.kana==="off"?"none":"";$("#kanaCol").value=st.kanaCol||st.theme.alphaLeg;$("#kanaColX").disabled=!st.kanaCol;
  $("#kanaHint").textContent=st.kana==="off"?(KANA_SETS.test(st.themeName||"")?"Este set tiene kits con hiragana (Gaijin: latín + kana · Hiragana: solo kana). Actívalo arriba.":"Hiragana en la posición JIS, como los kits japoneses de GMK. Funciona con cualquier set."):
    st.kana==="sub"?"Letra latina arriba a la izquierda y kana abajo a la derecha (los símbolos AltGr pasan arriba a la derecha).":"Las teclas alfanuméricas llevan solo el kana (monoleyenda); los modificadores no cambian.";
  $("#langHint").textContent=hint[st.lang][st.std]+(st.size==="40"?" En 40% muchos símbolos van por capas.":"")+(hasKnob()?" Rueda de volumen arriba a la derecha.":"")+(st.size==="75s"?" Estilo Ajazz AK820 Pro / Yunzii AL80: pantalla y rueda arriba a la derecha.":st.size==="98s"?" Estilo 98% compacto con pantalla y rueda sobre el numpad.":"");
  const [,c1,c2]=BGS[st.bg];$("#stage").style.background=`linear-gradient(180deg,${c1},${c2})`;
  if(st.mode==="3d"&&K3.ok)updateDesk();
  renderSwCur();updateSwSel();
  clearTimeout(render.h);render.h=setTimeout(()=>{try{history.replaceState(history.state,"","#b="+encodeState(st))}catch(e){}},250);
}
function loadFromHash(){const m=location.hash.match(/#b=([^&]+)/);if(m){const s=decodeState(m[1]);if(s){st=s;return true}}return false}


/* fichas técnicas de los teclados de serie para el comparador. Con 'src': sacadas de fichas oficiales o reseñas (enlazadas);
   con 'kn': datos generales de la marca sin medir aquí. Lo que no está, no se ha podido confirmar y sale como «sin datos». */
const SPECS={"Yunzii AL80":{"w":314.5,"d":137.7,"h":41.1,"g":1440,"conn":"tri","hs":"3/5","fw":"QMK/VIA","soft":"VIA (web) + app de la pantalla (Windows)","poll":1000,"bat":6000,"mount":"gasket","src":["https://root-nation.com/es/pc-es/pc-accessories-es/es-yunzii-al80-review/","https://lumekeebs.com/collections/yunzii-keyboards/products/yunzii-al80-qmk-via-aluminum-lcd-mechanical-keyboard"]},"Yunzii B75 Pro":{"w":330,"d":140,"h":45,"g":900,"conn":"tri","hs":"3/5","fw":"propio","soft":"app propia (Windows)","bat":4000,"mount":"gasket","src":["https://root-nation.com/en/pc-en/pc-accessories-en/en-yunzii-b75pro-review","https://keeb-finder.com/keyboards/yunzii-b75-pro"]},"Glorious GMMK Pro":{"w":332,"d":134.8,"h":32,"g":1510,"ang":6,"conn":"cable","hs":"3/5","fw":"QMK/VIA","soft":"Glorious CORE (Windows) o QMK","poll":1000,"mount":"gasket","src":["https://gloriousgaming.com/en-de/products/glorious-gmmk-pro-75-barebone-black","https://www.tomshardware.com/reviews/glorious-gmmk-pro-keyboard-barebones-kit"]},"Akko 5075B Plus":{"w":335,"d":146,"h":42,"conn":"tri","hs":"3/5","fw":"propio","soft":"Akko Cloud Driver (Windows)","poll":1000,"bat":3000,"mount":"gasket","angs":"5° / 7,5° / 11°","src":["https://computerlounge.co.nz/products/akko-5075b-plus-sp-horizon-75-rgb-wireless-mechanical-keyboard-creamy-blue-switch","https://akkogear.de/en/pages/spec-5075b-en"]},"Akko 3068B Plus":{"w":316,"d":107,"h":39,"g":700,"conn":"tri","hs":"3/5","hsn":"5 pines salvo las teclas 1 y 2 (3 pines)","fw":"propio","soft":"Akko Cloud Driver (Windows)","bat":1800,"src":["https://www.pccasegear.com/products/58002/akko-3068b-plus-black-gold-rgb-hot-swap-wireless-cs-jelly-purple","https://ozbargain.com.au/node/739870"]},"Corsair K70 RGB PRO":{"w":444,"d":166,"h":40,"g":1150,"conn":"cable","hs":"no","fw":"propio","soft":"iCUE (Windows/macOS)","poll":8000,"src":["https://www.overclockers.co.uk/corsair-k70-rgb-pro-usb-mechanical-gaming-keyboard-cherry-mx-red-uk-ch-910-kb-0bj-cs.html","https://www.techspot.com/news/93360-corsair-updated-k70-rgb-pro-keyboard-features-8000.html"]},"Corsair K65 PLUS":{"conn":"tri","hs":"5","fw":"propio","soft":"iCUE","poll":1000,"bat":4200,"mount":"top mount","src":["https://www.corsair.com/explorer/gamer/keyboards/corsair-k65-plus-wireless-everything-you-need-to-know/","https://www.corsair.com/eu/et/explorer/gamer/keyboards/corsair-k65-plus-wireless-everything-you-need-to-know/"]},"Corsair K65 RGB MINI":{"w":294,"d":105,"h":44,"g":580,"conn":"cable","hs":"no","fw":"propio","soft":"iCUE","poll":8000,"src":["https://www.guru3d.com/review/corsair-k65-rgb-mini-keyboard-review/page-2/","https://www.corsair.com/us/en/p/keyboards/ch-9194010-na/k65-rgb-mini-60-mechanical-gaming-keyboard-cherry-mx-red-black-ch-9194010-na"]},"Razer BlackWidow V4 75%":{"w":321,"d":155.5,"h":24,"g":815,"conn":"cable","hs":"3/5","fw":"propio","soft":"Razer Synapse","poll":8000,"src":["https://www.tomshardware.com/reviews/razer-blackwidow-v4-75","https://razer.com/mena-en/gaming-keyboards/razer-blackwidow-v4-75"]},"Razer Huntsman Mini":{"d":103.3,"h":36.8,"g":523,"conn":"cable","hs":"no","fw":"propio","soft":"Razer Synapse","src":["https://mysupport.razer.com/app/answers/detail/a_id/2723","https://www.highgroundgaming.com/razer-huntsman-mini-60-keyboard-review/"]},"Glorious GMMK 2 65%":{"g":900,"conn":"cable","hs":"si","fw":"propio","soft":"Glorious CORE","kn":1},"Razer BlackWidow V3":{"conn":"cable","hs":"no","fw":"propio","soft":"Razer Synapse","kn":1},"Logitech G PRO X TKL":{"conn":"tri","hs":"no","fw":"propio","soft":"Logitech G HUB","kn":1,"connn":"LIGHTSPEED 2,4 GHz, Bluetooth y cable"},"Logitech G512":{"conn":"cable","hs":"no","fw":"propio","soft":"Logitech G HUB","kn":1},"Mars Gaming MK80":{"w":348,"d":119,"h":35,"conn":"cable"},"Mars Gaming MK80 Blanco":{"w":348,"d":119,"h":35,"conn":"cable"},"Newskill Serike V2 TKL":{"conn":"cable"},"Newskill Serike V2 Ivory":{"conn":"cable"},"Redragon K552 Kumara":{"conn":"cable","hf":30},"Redragon K617 Fizz":{"conn":"cable"},"Redragon K556 Devarajas":{"conn":"cable"},"Keychron Q1 Pro":{"g":1736,"conn":"bt","hs":"3/5","fw":"QMK/VIA","soft":"VIA / Keychron Launcher (web)","bat":4000,"mount":"gasket","kn":1},"Ajazz AK820 Pro":{"conn":"tri","hs":"si","fw":"propio","soft":"driver de Ajazz","kn":1},"Keychron K2":{"conn":"bt","hs":"opc","fw":"none","soft":"sin software (atajos de teclado)","kn":1},"Keychron K8":{"conn":"bt","hs":"opc","fw":"none","soft":"sin software (atajos de teclado)","kn":1},"Keychron K6":{"conn":"bt","hs":"opc","fw":"none","soft":"sin software (atajos de teclado)","kn":1},"Keychron V1 (con rueda)":{"conn":"cable","hs":"3/5","fw":"QMK/VIA","soft":"VIA / Keychron Launcher (web)","kn":1},"Keychron Q2":{"conn":"cable","hs":"3/5","fw":"QMK/VIA","soft":"VIA / Keychron Launcher (web)","mount":"gasket","kn":1},"Ducky One 3 Mini":{"conn":"cable","hs":"si","kn":1},"Ducky One 3 SF":{"conn":"cable","hs":"si","kn":1},"Ducky One 3 TKL":{"conn":"cable","hs":"si","kn":1},"Ducky One 3":{"conn":"cable","hs":"si","kn":1},"HyperX Alloy Origins 60":{"w":296,"d":105,"h":37,"conn":"cable","hs":"no","fw":"propio","soft":"HyperX NGENUITY","kn":1},"HyperX Alloy Origins Core":{"conn":"cable","hs":"no","fw":"propio","soft":"HyperX NGENUITY","kn":1,"angs":"3°, 7° y 11°"},"SteelSeries Apex Pro TKL":{"conn":"cable","hs":"no","fw":"propio","soft":"SteelSeries GG","kn":1},"Wooting 60HE":{"conn":"cable","hs":"he","fw":"propio","soft":"Wootility (web y app)","kn":1,"hf":18},"Wooting 80HE":{"conn":"cable","hs":"he","fw":"propio","soft":"Wootility (web y app)","poll":8000,"kn":1},"ASUS ROG Azoth":{"conn":"tri","hs":"si","fw":"propio","soft":"Armoury Crate","mount":"gasket","kn":1},"Epomaker TH80 Pro":{"w":328,"d":142,"h":40,"conn":"tri","hs":"si","fw":"propio","soft":"driver de Epomaker","kn":1},"Epomaker RT100":{"conn":"tri","hs":"si","fw":"propio","soft":"driver de Epomaker","kn":1},"AULA F75":{"w":322.7,"d":143.2,"h":43.1,"conn":"tri","hs":"si","fw":"propio","soft":"driver de AULA","mount":"gasket","kn":1},"MonsGeek FUN60 Pro":{"hs":"he","fw":"propio","soft":"driver web de MonsGeek","poll":8000,"mount":"tray","kn":1},"MonsGeek FUN60 Ultra":{"conn":"inal","hs":"he","hsn":"la versión TMR admite también switches mecánicos de 5 pines","fw":"propio","soft":"driver web de MonsGeek","poll":8000,"kn":1},"Gamakay TK75 Pro":{"conn":"tri","hs":"3/5","bat":4000,"mount":"gasket"},"Gamakay LK75":{"g":847,"conn":"tri","bat":5000,"mount":"top mount"},"Royal Kludge R75":{"hs":"3/5","fw":"QMK/VIA","soft":"VIA","mount":"gasket"},"AULA F75 Max":{"conn":"tri","hs":"si","fw":"propio","soft":"driver de AULA","hf":20,"kn":1},"Royal Kludge RK61":{"fw":"propio","soft":"software de Royal Kludge","kn":1},"Royal Kludge RK84":{"h":44,"conn":"tri","fw":"propio","soft":"software de Royal Kludge","kn":1},"Logitech G PRO X 60":{"conn":"tri","fw":"propio","soft":"Logitech G HUB","kn":1,"connn":"LIGHTSPEED 2,4 GHz, Bluetooth y cable"},"Corsair K100 RGB":{"conn":"cable","hs":"no","fw":"propio","soft":"iCUE","poll":8000,"kn":1},"Razer Huntsman V3 Pro TKL":{"conn":"cable","hs":"no","fw":"propio","soft":"Razer Synapse","kn":1},"Glorious GMMK 3 Pro 75%":{"hs":"si","fw":"propio","soft":"Glorious CORE","kn":1},"Leopold FC900R":{"conn":"cable","hs":"no","fw":"none","soft":"sin software (DIP switches)","kn":1},"Leopold FC750R":{"conn":"cable","hs":"no","fw":"none","soft":"sin software (DIP switches)","kn":1},"Varmilo VA87M":{"conn":"cable","hs":"no","fw":"none","soft":"sin software","kn":1},"Krom Kasic":{"w":425,"d":135,"g":770,"conn":"cable"},"Tempest K20 Beast":{"w":310,"d":101,"h":36},"Trust GXT 865 Asta":{"w":444,"d":133,"h":41,"conn":"cable"},"Keychron Q1 HE":{"conn":"tri","hs":"he","fw":"QMK/VIA","soft":"Keychron Launcher (web)","kn":1},"MonsGeek M1W V3":{"w":333,"d":146,"h":32.6,"g":1900,"conn":"tri","hs":"3/5","kn":1},"Corsair K70 MAX":{"w":442,"d":166,"h":39.2,"conn":"cable","fw":"propio","soft":"iCUE","poll":8000,"kn":1},"Ajazz AK680 MAX":{"w":324,"d":115,"h":42.5,"conn":"cable","fw":"propio","soft":"driver web de Ajazz","kn":1},"NuPhy Halo75 V2":{"w":320,"d":135,"hf":21.1,"h":32.8,"conn":"tri","hs":"3/5","fw":"QMK/VIA","soft":"VIA (web)","mount":"gasket","kn":1,"src":["https://www.tomshardware.com/peripherals/mechanical-keyboards/nuphy-halo75-v2-review"]},"Razer Huntsman V3 Pro Mini":{"conn":"cable","hs":"no","fw":"propio","soft":"Razer Synapse","kn":1},"Yunzii AL71 (68%)":{"w":310,"d":100,"h":38,"conn":"tri"},"Newskill Gungnyr TKL Pro":{"conn":"cable"},"GravaStar Mercury K1 Pro":{"w":415,"d":178.6,"h":57.6,"g":1180,"conn":"tri","hs":"si","fw":"propio","soft":"software de GravaStar","bat":8000,"kn":1,"dimn":"con las patas"},"GravaStar Mercury K1":{"conn":"tri","hs":"si","fw":"propio","soft":"software de GravaStar","bat":8000,"mount":"gasket","kn":1},"ATK 68 V2":{"conn":"cable","hs":"he","fw":"propio","soft":"ATK Hub (web)","poll":8000,"mount":"tray","kn":1},"ATK RS6 Ultra":{"hs":"he","fw":"propio","soft":"ATK Hub (web)","poll":8000,"kn":1},"ATK Edge 75 HE":{"conn":"cable","hs":"he","fw":"propio","soft":"ATK Hub (web)","poll":8000,"mount":"gasket","src":["https://www.atk.store/en-fr/products/atk-edge-75-he-esports-magnetic-keyboard"]},"8BitDo Retro Mechanical Keyboard":{"conn":"tri","hs":"si","fw":"propio","soft":"8BitDo Ultimate Software","kn":1},"8BitDo Retro 108":{"conn":"tri","hs":"si","fw":"propio","soft":"8BitDo Ultimate Software","kn":1},"Qwertykeys Evo80":{"w":357,"d":136.4,"g":1900,"ang":7,"conn":"tri","hs":"si","fw":"QMK/VIA","soft":"VIA (web)","bat":8000,"mount":"leaf-spring gasket","src":["https://www.igorslab.de/en/qwertykeys-evo-80-premium-tkl-keyboard-mit-wireless-features-zum-top-preis/","https://keeb-finder.com/keyboards/compare/evo80-80-percent-tkl-fully-built-mechanical-keyboard-preorder-vs-keychron-q3-he-qmk-wireless-custom-keyboard"]},"Evoworks Evo75":{"w":323,"d":143,"g":2000,"ang":8,"conn":"tri","hs":"si","bat":8000,"batn":"dos baterías de 4000 mAh","mount":"butterfly leaf-spring","src":["https://keeb-finder.com/keyboards/compare/evo80-80-percent-tkl-fully-built-mechanical-keyboard-preorder-vs-evoworks-evo75-keyboard","https://kbd.news/Evoworks-Evo75-review-2725.html"]},"IQUNIX EZ80":{"ang":6.5,"conn":"cable","hs":"he","fw":"propio","soft":"software EZ de IQUNIX","poll":8000,"mount":"gasket","src":["https://www.notebookcheck.net/Iqunix-launches-EZ80-TKL-Hall-effect-gaming-keyboard-with-8-kHz-polling-0-005-mm-RT-and-an-eye-watering-price.1016622.0.html","https://www.rtings.com/keyboard/tools/compare/iqunix-ez80-ez75-qwertykeys-hex80/101121/109857"]},"IQUNIX ZX75":{"conn":"tri","hs":"si","kn":1}};
/* ============ comparador de teclados ============
   Dos teclados cualesquiera (tu build, guardados, de serie o kits): siluetas superpuestas a escala real estilo EloShapes
   (planta, perfil y frontal con medidas), ficha con precio, comodidad y funciones, y los dos juntos en 3D. */
const CMP={a:"cur",b:"",tab:"shape",align:"c"},CMP_COL=["#a27bff","#ff9f43"],U_MM=19.05;
function cloneSt(s){return JSON.parse(JSON.stringify(s))}
function withSt(s,fn){const keep=st;st=s;try{return fn()}finally{st=keep}}
function replaceSt(s){for(const k of Object.keys(st))delete st[k];Object.assign(st,s)}
function cmpBase(){return Object.assign(cloneSt(DEFAULT),{std:st.std,lang:st.lang,kana:st.kana})}
function cmpOptions(){const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");let h=`<optgroup label="Ahora"><option value="cur">Tu build actual · ${esc(st.name||"Mi teclado")}</option></optgroup>`;
  const sv=store.get("keeblab-builds",[]);if(sv.length)h+=`<optgroup label="Tus builds guardados">${sv.map((b,i)=>`<option value="sv:${i}">${esc(b.name)}</option>`).join("")}</optgroup>`;
  const bys=(arr,f)=>{const m=new Map();arr.forEach((x,i)=>{const b=f(x);if(!m.has(b))m.set(b,[]);m.get(b).push(i)});return m};
  bys(PRESETS,p=>p[0]).forEach((ix,b)=>{h+=`<optgroup label="De serie · ${esc(b)}">${ix.map(i=>`<option value="p:${i}">${esc(PRESETS[i][0]+" "+PRESETS[i][1])}</option>`).join("")}</optgroup>`});
  bys(KITS,k=>k.b).forEach((ix,b)=>{h+=`<optgroup label="Kits · ${esc(b)}">${ix.map(i=>`<option value="k:${i}">${esc(KITS[i].b+" "+KITS[i].m)}${KITS[i].caseOnly?" (solo carcasa)":""}</option>`).join("")}</optgroup>`});
  return h}
function cmpState(id){if(id==="cur")return cloneSt(st);const [t,n]=String(id).split(":"),i=+n;
  if(t==="sv"){const b=store.get("keeblab-builds",[])[i];return b?sanitize(b.state):null}
  if(t==="p")return presetState(i,0,cmpBase());if(t==="k")return kitState(i,cmpBase());return null}
// geometría de la carcasa tal y como la dibuja el 3D (misma fórmula que build3D), en milímetros
function caseGeom(s){return withSt(s,()=>{const {keys,W,H}=buildLayout(s.size,s.std==="iso"),LK=s.look||DEFAULT.look,fl=s.floating;
  const pad=fl?.22:.5,padB=fl?.26:.62,padT=Math.max(s.media?(fl?1.05:1.2):pad,bodyBand()),cw=W+2*pad,cd=H+padT+padB;
  const hF=LK.f?Math.max(.6,Math.min(1.6,LK.f/U_MM)):(fl?.7:.9),ang=LK.a||6,tanA=Math.tan(ang*Math.PI/180);
  const edge=LK.e==="auto"?(["alu","brass","ecoat"].includes(s.material)?"chamfer":"round"):LK.e,bvt=edge==="round"?.1:edge==="sharp"?.025:.07,bvs=edge==="round"?.09:edge==="sharp"?.025:.07;
  const B=bodyOf(),R=(edge==="round"||B.top?.5:edge==="sharp"?.14:.32)+bvs,well=fl?.03:.36,P=PROF3[s.profile]||PROF3.cherry,capTop=-well+.33+P.h[5]/U_MM,cap=capTop-bvt; // lo que asoma la keycap sobre la tapa
  return{keys,W,H,capTop:capTop*U_MM,bvt:bvt*U_MM,w:(cw+2*bvs)*U_MM,d:(cd+2*bvs)*U_MM,hf:(hF+bvt)*U_MM,hb:(hF+bvt+cd*tanA)*U_MM,cap:cap*U_MM,ang,r:R*U_MM,fl,
    hole:{x:(bvs+pad-.1)*U_MM,y:(bvs+padT-.1)*U_MM,w:(W+.2)*U_MM,h:(H+.2)*U_MM},knob:keys.some(k=>k.id==="knob"),screen:hasScreen()}})}
const parseDims=t=>{const m=String(t||"").match(/(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*(mm|cm)/i);if(!m)return null;const f=m[4].toLowerCase()==="cm"?10:1,v=[1,2,3].map(i=>parseFloat(m[i].replace(",","."))*f).sort((a,b)=>b-a);return{w:v[0],d:v[1],h:v[2]}};
function cmpInfo(id){const s=cmpState(id);if(!s)return null;const [t,ni]=String(id).split(":"),i=+ni;
  let pr=t==="p"?PRESETS[i]:null,kit=t==="k"?KITS[i]:(s.kit?kitByName(s.kit):null);
  if(!pr&&!kit&&s.retail)pr=PRESETS.find(p=>`${p[0]} ${p[1]}`===s.name)||null; // build cargado desde un teclado de serie
  const stock=pr&&withSt(s,stockBuild),kind=t==="p"?"De serie":t==="k"?(kit&&kit.caseOnly?"Carcasa suelta":"Kit barebone"):(id==="cur"?"Tu build":"Guardado")+(stock?" · tal cual viene de serie":kit?" · sobre el kit "+kit.b+" "+kit.m:"");
  const spec=pr?(SPECS[`${pr[0]} ${pr[1]}`]||{}):{},geo=caseGeom(s),n=keyCount(geo.keys);
  const real={};
  if(spec.w)Object.assign(real,{w:spec.w,d:spec.d,h:spec.h});else if(kit){const p=parseDims(kit.det);if(p)Object.assign(real,p)}
  real.g=spec.g||(kit&&kit.kg?kit.kg*1000:0);real.hf=spec.hf||(kit&&kit.front)||(s.look&&s.look.f)||0;real.ang=spec.ang||(kit&&kit.ang)||(s.look&&s.look.a)||0;
  const price=withSt(s,()=>{if(stock)return{v:s.retail,txt:pr[2].priceX?"precio en tienda":"precio aproximado"};
    const p=priceInfo(),kc=s.kcPrice||0;return{v:p.total+kc,txt:p.txt+(kc?` + keycaps ~${fmtE(kc)}`:"")}});
  return{id,s,pr,kit,kind,spec,geo,real,n,price,name:s.name||(pr?pr[0]+" "+pr[1]:kit?kit.b+" "+kit.m:"Mi teclado")}}
// lo que de verdad cambia al usarlo: altura delante, inclinación, montaje, fuerza del switch y reposamuñecas
function comfortOf(I){let sc=6;const why=[],add=(v,t)=>{sc+=v;why.push([v,t])};
  const kt=(I.real.hf||I.geo.hf)-I.geo.bvt+I.geo.capTop,hs=(I.real.hf?"":"≈ ")+Math.round(kt); // altura a la que escribes: tapa delante + lo que asoma la keycap de la fila de abajo
  if(I.s.wrist)add(1,"trae reposamuñecas");
  if(kt<=26)add(1.5,`teclas bajas delante (${hs} mm): la muñeca va casi plana`);else if(kt<=31)add(.6,`altura de escritura moderada (${hs} mm)`);else if(kt>=36&&!I.s.wrist)add(-1,`teclas altas delante (${hs} mm): pide reposamuñecas`);else add(0,`altura de escritura normal (${hs} mm)`);
  const ang=I.real.ang;if(!ang);else if(ang>=4&&ang<=7.5)add(.5,`inclinación cómoda (${String(ang).replace(".",I18N.dec)}°)`);else if(ang>9)add(-.5,`inclinación pronunciada (${String(ang).replace(".",I18N.dec)}°)`);
  const mt=String((I.kit&&I.kit.mount)||I.spec.mount||"").toLowerCase();
  if(/gasket|leaf|butterfly|o-ring|block/.test(mt))add(1,`montaje ${mt.split(/[ (]/)[0]}: pulsación más amortiguada`);else if(/tray/.test(mt))add(-.5,"montaje tray: tacto más rígido");
  const f=I.s.sw&&I.s.sw.force;if(f){if(f<=45)add(.5,`switches ligeros (${f} gf)`);else if(f>=60)add(-.5,`switches duros (${f} gf)`)}
  if(I.s.size==="40")add(-.7,"40%: muchas teclas por capas");
  return{v:Math.max(1,Math.min(10,Math.round(sc*10)/10)),why}}
function hsText(I){const h=I.kit?I.kit.hs:I.spec.hs;if(!h)return null;
  return{"3/5":"Sí · 3 y 5 pines","5":"Sí · 5 pines","3":"Sí · 3 pines",si:"Sí (MX; pines sin especificar)",opc:"Según versión (hay versión hot-swap)",no:"No (switches soldados)",he:"Sí · switches magnéticos",opt:"Sí · switches ópticos"}[h]||String(h).replace(/^5-pin$/,"Sí · 5 pines").replace(/^3-pin y 5-pin$/,"Sí · 3 y 5 pines")}
function fwText(I){if(I.kit)return I.kit.fw||null;const f=I.spec.fw,so=I.spec.soft;if(!f&&!so)return null;return so||f}
function connText(I){if(I.kit)return I.kit.conn||null;const c=I.spec.conn;return I.spec.connn||{tri:"Tri-modo: cable, Bluetooth y 2,4 GHz",bt:"Cable y Bluetooth",cable:"Solo cable",inal:"Cable e inalámbrico 2,4 GHz"}[c]||null}
function platText(s){return{mx:"Mecánico MX",he:"Magnético (Hall effect)",optical:"Óptico",ec:"Electrocapacitivo (EC)"}[s.plat||platOfSw(s.sw)]||"Mecánico MX"}
function webCfg(I){const t=((fwText(I)||"")+" "+(I.spec.soft||"")).toLowerCase();if(/via|web|launcher|wootility|tofix/.test(t))return"Sí";if(I.spec.fw==="none"||/sin software/.test(t))return"No hace falta";if(t.trim())return"No (programa para instalar)";return null}
function cmpFeatures(I){const fw=(fwText(I)||"").toLowerCase(),hs=hsText(I)||"",c=(connText(I)||"").toLowerCase();
  return[["QMK/VIA",/via|qmk/.test(fw)],["Hot-swap",/^sí|según/i.test(hs)],["Config. web",webCfg(I)==="Sí"],["Magnético (HE)",(I.s.plat||platOfSw(I.s.sw))==="he"],["Inalámbrico",/bluetooth|2,4|2\.4|tri|inalámb/.test(c)],["RGB",!!I.s.rgb],["Rueda",I.geo.knob||!!I.s.media],["Pantalla",I.geo.screen]]}
/* ---------- siluetas a escala (mm) ---------- */
function cmpShapes(A,B){const L=[A,B],mmW=Math.max(...L.map(I=>I.real.w||I.geo.w)),mmD=Math.max(...L.map(I=>I.real.d||I.geo.d));
  const dimsOf=I=>{const w=I.real.w||I.geo.w,d=I.real.d||I.geo.d,sx=w/I.geo.w,sy=d/I.geo.d;return{w,d,sx,sy,hf:I.real.hf||I.geo.hf,hb:I.geo.hb*(I.real.hf?I.real.hf/I.geo.hf:1),r:Math.min(I.geo.r,w/2,d/2)}};
  const D=L.map(dimsOf),M=24,al=CMP.align,escN=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;"),nm=L.map(I=>escN(I.name.length>28?I.name.slice(0,27)+"…":I.name));
  const grid=(x0,y0,w,h)=>{let g="";for(let x=0;x<=w;x+=10)g+=`<line x1="${x0+x}" y1="${y0}" x2="${x0+x}" y2="${y0+h}" class="${x%50?"g1":"g5"}"/>`;for(let y=0;y<=h;y+=10)g+=`<line x1="${x0}" y1="${y0+y}" x2="${x0+w}" y2="${y0+y}" class="${y%50?"g1":"g5"}"/>`;return g};
  const rr=(x,y,w,h,r)=>`M${x+r},${y}H${x+w-r}Q${x+w},${y} ${x+w},${y+r}V${y+h-r}Q${x+w},${y+h} ${x+w-r},${y+h}H${x+r}Q${x},${y+h} ${x},${y+h-r}V${y+r}Q${x},${y} ${x+r},${y}Z`;
  const W0=mmW+2*M,H0=mmD+2*M+18,FS=(W0/62).toFixed(1);
  // planta
  let top=`<svg viewBox="${-M} ${-M-18} ${W0} ${H0}" class="cmpsvg" style="font-size:${FS}px" role="img" aria-label="Siluetas vistas desde arriba">${grid(-M,-M-18,W0,H0)}`;
  D.forEach((d,i)=>{const x=al==="c"?(mmW-d.w)/2:0,y=al==="c"?(mmD-d.d)/2:mmD-d.d,I=L[i],h=I.geo.hole;
    top+=`<path d="${rr(x,y,d.w,d.d,d.r)}" fill="${CMP_COL[i]}" fill-opacity=".13" stroke="${CMP_COL[i]}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
    top+=`<rect x="${x+h.x*d.sx}" y="${y+h.y*d.sy}" width="${h.w*d.sx}" height="${h.h*d.sy}" rx="2" fill="none" stroke="${CMP_COL[i]}" stroke-opacity=".55" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>`;
    top+=`<text x="${x+d.w/2}" y="${-M-12+(i?+FS*1.25:0)}" class="dim" fill="${CMP_COL[i]}" text-anchor="middle">${nm[i]} · ${Math.round(d.w)} × ${Math.round(d.d)} mm</text>`});
  top+=`</svg>`;
  // perfil (delante a la izquierda)
  const hMax=Math.max(...D.map(d=>d.hb+L[0].geo.cap+4)),SW=mmD+2*M,SH=hMax+2*M;
  let side=`<svg viewBox="${-M} ${-hMax-M} ${SW} ${SH}" class="cmpsvg" style="font-size:${FS}px;width:${Math.max(48,SW/W0*100).toFixed(1)}%" role="img" aria-label="Perfiles laterales">${grid(-M,-hMax-M,SW,SH)}<line x1="${-M}" y1="0" x2="${SW-M}" y2="0" class="floor"/>`;
  D.forEach((d,i)=>{const x=al==="c"?(mmD-d.d)/2:0,I=L[i],cap=I.geo.cap,ins=Math.min(d.d*.06,9);
    side+=`<path d="M${x},0 L${x+d.d},0 L${x+d.d},${-d.hb} L${x+ins},${-d.hf} Q${x},${-d.hf} ${x},${-d.hf+Math.min(4,d.hf/3)} Z" fill="${CMP_COL[i]}" fill-opacity=".13" stroke="${CMP_COL[i]}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
    const kF=x+d.d-(I.geo.hole.y+I.geo.hole.h)*d.sy,kB=x+d.d-I.geo.hole.y*d.sy,yAt=xx=>-(d.hf+(d.hb-d.hf)*(xx-x)/d.d); // zona de teclas: el hueco se mide desde atrás
    side+=`<path d="M${kF} ${yAt(kF)-cap} L${kB} ${yAt(kB)-cap}" stroke="${CMP_COL[i]}" stroke-dasharray="5 3" stroke-opacity=".8" vector-effect="non-scaling-stroke"/>`;
    side+=`<text x="${-M+4}" y="${-hMax-M+FS*1.3*(i+1)}" class="dim" fill="${CMP_COL[i]}">${nm[i]}: ${d.hf.toFixed(0)} mm delante · ${d.hb.toFixed(0)} mm detrás</text>`});
  side+=`</svg>`;
  // frontal
  const FH=hMax+2*M;
  let front=`<svg viewBox="${-M} ${-hMax-M} ${W0} ${FH}" class="cmpsvg" style="font-size:${FS}px" role="img" aria-label="Vista frontal">${grid(-M,-hMax-M,W0,FH)}<line x1="${-M}" y1="0" x2="${W0-M}" y2="0" class="floor"/>`;
  D.forEach((d,i)=>{const x=al==="c"?(mmW-d.w)/2:0,cap=L[i].geo.cap,r=Math.min(4,d.hf/3);
    front+=`<rect x="${x}" y="${-d.hb}" width="${d.w}" height="${d.hb}" rx="${r}" fill="${CMP_COL[i]}" fill-opacity=".07" stroke="${CMP_COL[i]}" stroke-opacity=".5" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>`;
    front+=`<rect x="${x}" y="${-d.hf}" width="${d.w}" height="${d.hf}" rx="${r}" fill="${CMP_COL[i]}" fill-opacity=".14" stroke="${CMP_COL[i]}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
    front+=`<line x1="${x+d.w*.06}" y1="${-d.hb-cap}" x2="${x+d.w*.94}" y2="${-d.hb-cap}" stroke="${CMP_COL[i]}" stroke-dasharray="5 3" vector-effect="non-scaling-stroke"/>`});
  front+=`</svg>`;
  const est=L.map((I,i)=>I.real.w?`<span style="color:${CMP_COL[i]}">●</span> medidas de la ficha${I.real.h?` (alto total ${Math.round(I.real.h)} mm)`:""}`:`<span style="color:${CMP_COL[i]}">●</span> medidas estimadas con el modelo 3D`).join(" · ");
  const legend=`<div class="cmplegend" aria-label="Colores">${L.map((I,i)=>`<span><i style="background:${CMP_COL[i]};box-shadow:0 0 0 2px ${CMP_COL[i]}55"></i><b style="color:${CMP_COL[i]}">${i?"B":"A"}</b> ${escN(I.name)}</span>`).join("")}</div>`;
  return`${legend}<div class="cmpal"><span>Alinear:</span><button data-al="c" aria-pressed="${al==="c"}">Centrados</button><button data-al="l" aria-pressed="${al==="l"}">Por la esquina delantera</button></div>
    <h4>Vista superior</h4>${top}<div class="cmprow"><div><h4>Perfil lateral <small>(delante a la izquierda)</small></h4>${side}</div></div><h4>Vista frontal</h4>${front}
    <p class="hint">Cuadrícula de 10 mm (líneas fuertes cada 5 cm). Trazo continuo: carcasa; discontinuo: zona de teclas y altura de las keycaps. ${est}.</p>`}
/* ---------- ficha ---------- */
function cmpTable(A,B){const L=[A,B],esc=t=>String(t==null||t===""?"—":t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const C=L.map(comfortOf),rows=[];const row=(k,f,better)=>{const v=L.map(f);let cls=["",""];if(better){const n=L.map((I,i)=>better(I,i));if(n[0]!=null&&n[1]!=null&&n[0]!==n[1])cls=n[0]>n[1]?["good",""]:["","good"]}rows.push(`<tr><th>${k}</th>${v.map((x,i)=>`<td class="${cls[i]}">${x==null||x===""?'<span class="nd">sin datos</span>':x}</td>`).join("")}</tr>`)};
  row("Tipo",I=>esc(I.kind)+(I.kit&&I.kit.caseOnly?' · <span class="nd">PCB y placa aparte</span>':""));
  row("Precio",I=>`<b>≈ ${fmtE(I.price.v)}</b><br><small>${esc(I.price.txt)}</small>`,I=>-I.price.v);
  row("Layout",I=>`${esc(SIZES[I.s.size].l)} · ${I.n} teclas · ${I.s.std.toUpperCase()}`);
  row("Medidas (an × fo × al)",I=>I.real.w?`${Math.round(I.real.w)} × ${Math.round(I.real.d)}${I.real.h?" × "+Math.round(I.real.h):""} mm${I.spec.dimn?` <small>(${esc(I.spec.dimn)})</small>`:""}`:`≈ ${Math.round(I.geo.w)} × ${Math.round(I.geo.d)} mm <small>(estimadas)</small>`);
  row("Peso",I=>I.real.g?`${(I.real.g/1000).toFixed(2).replace(".",I18N.dec)} kg`:null);
  row("Altura delante · inclinación",I=>`${I.real.hf?String(I.real.hf).replace(".",I18N.dec)+" mm":"≈ "+I.geo.hf.toFixed(0)+" mm"} · ${I.real.ang?String(I.real.ang).replace(".",I18N.dec)+"°":'<span class="nd">inclinación sin datos</span>'}${I.spec.angs?` <small>(patas: ${esc(I.spec.angs)})</small>`:""}`);
  row("Comodidad (estimación)",(I,i)=>`<div class="cbar"><i style="width:${C[i].v*10}%;background:${CMP_COL[i]}"></i></div><b>${String(C[i].v).replace(".",I18N.dec)}/10</b><ul class="why">${C[i].why.map(([v,t])=>`<li class="${v>0?"p":v<0?"m":"z"}">${v>0?"+":v<0?"−":"·"} ${esc(t)}</li>`).join("")}</ul>`,(I,i)=>C[i].v);
  row("Carcasa",I=>`${esc(MATERIALS[I.s.material].n)}${I.s.look&&I.s.look.sh?" · "+esc(BODIES[I.s.look.sh].n.split(":")[0]):""}`);
  row("Montaje",I=>{const m=(I.kit&&I.kit.mount)||I.spec.mount;return m?esc(m):null});
  row("Switches",I=>`${esc(I.s.sw.brand+" "+I.s.sw.name)}<br><small>${esc(swLine(I.s.sw))}</small>`);
  row("Tecnología",I=>esc(platText(I.s)));
  row("Hot-swap",I=>{const t=hsText(I);return t?esc(t)+(I.spec.hsn?` <small>(${esc(I.spec.hsn)})</small>`:""):null});
  row("Firmware / software",I=>{const t=fwText(I);return t?esc(t):null});
  row("Configurar desde el navegador",I=>{const w=webCfg(I);return w?esc(w)+(w==="Sí"&&/via/i.test(fwText(I)||"")?' <small>(usevia.app)</small>':""):null});
  row("Conexión",I=>{const t=connText(I);return t?esc(t):null});
  row("Polling",I=>I.spec.poll?`${I.spec.poll.toLocaleString(I18N.loc)} Hz`:null,I=>I.spec.poll||null);
  row("Batería",I=>{const b=I.spec.bat||(I.kit&&I.kit.bat);return b?`${b.toLocaleString(I18N.loc)} mAh${I.spec.batn?` <small>(${esc(I.spec.batn)})</small>`:""}`:null},I=>I.spec.bat||(I.kit&&I.kit.bat)||null);
  row("RGB",I=>I.kit?esc({"per-key":"Por tecla",none:"No","side light":"Laterales",underglow:"Inferior"}[I.kit.rgb]||I.kit.rgb):I.s.rgb?"Sí":"No");
  row("Funciones",I=>`<div class="feat">${cmpFeatures(I).map(([n,ok])=>`<span class="${ok?"on":"off"}">${ok?"✓":"✕"} ${n}</span>`).join("")}</div>`);
  const src=L.map(I=>{const u=(I.spec.src||[]).concat(I.kit?I.kit.src||[]:[]);return u.length?u.map(x=>`<a href="${x}" target="_blank" rel="noopener">${esc(new URL(x).hostname.replace(/^www\./,""))}</a>`).join(" · "):I.spec.kn?'<span class="nd">datos generales de la marca</span>':'<span class="nd">—</span>'});
  rows.push(`<tr><th>Fuentes</th>${src.map(x=>`<td><small>${x}</small></td>`).join("")}</tr>`);
  return`<div class="cmptbl"><table><thead><tr><th></th>${L.map((I,i)=>`<th style="color:${CMP_COL[i]}">${esc(I.name)}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>
    <p class="hint">La comodidad es una estimación de KeebLab: parte de 6 y suma o resta por altura delantera, inclinación, montaje, fuerza del switch y reposamuñecas. En verde, lo mejor de cada fila cuando se puede comparar. «Sin datos» = no lo hemos podido confirmar.</p>`}
function cmpOpen(){if(!CMP.b){const i=PRESETS.findIndex(p=>p[1]==="Q1 Pro");CMP.b="p:"+(i<0?0:i)}$("#cmp").hidden=false;cmpRender();setTimeout(()=>{const f=$("#cmpA");f&&f.focus()},30)}
function cmpClose(){$("#cmp").hidden=true}
function cmpRender(){if(!cmpState(CMP.a))CMP.a="cur";if(!cmpState(CMP.b))CMP.b="cur"; // un guardado borrado o un id viejo no deja el selector en blanco
  const A=cmpInfo(CMP.a),B=cmpInfo(CMP.b),opts=cmpOptions();
  const sel=(id,v,i)=>`<label class="cmpsel"><span class="dot" style="background:${CMP_COL[i]}"></span><b class="ab" style="color:${CMP_COL[i]}">${i?"B":"A"}</b><select id="${id}" aria-label="Teclado ${i?"B":"A"}">${opts}</select></label>`;
  $("#cmpBody").innerHTML=`<div class="cmphead"><h2 id="cmpT">Comparar teclados</h2><p class="cmphow">Elige aquí arriba los dos teclados que quieres comparar:</p><div class="cmpsels">${sel("cmpA",CMP.a,0)}<span class="vs">vs</span>${sel("cmpB",CMP.b,1)}</div>
    <div class="seg cmptabs" role="tablist"><button data-t="shape" aria-pressed="${CMP.tab==="shape"}">Tamaño</button><button data-t="table" aria-pressed="${CMP.tab==="table"}">Ficha y funciones</button><button data-t="3d">Ver los dos en 3D</button></div></div>
    <div id="cmpView">${CMP.tab==="table"?cmpTable(A,B):cmpShapes(A,B)}</div>
    <div class="cmpfoot"><button class="btn" data-load="a">Cargar el A en el editor</button><button class="btn" data-load="b">Cargar el B en el editor</button><button class="btn" id="cmpSwap">⇄ Intercambiar</button></div>`;
  $("#cmpA").value=CMP.a;$("#cmpB").value=CMP.b;
  $("#cmpA").onchange=e=>{CMP.a=e.target.value;cmpRender()};$("#cmpB").onchange=e=>{CMP.b=e.target.value;cmpRender()};
  $("#cmpSwap").onclick=()=>{[CMP.a,CMP.b]=[CMP.b,CMP.a];cmpRender()};
  $("#cmpBody").querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{if(b.dataset.t==="3d"){cmp3DStart(A.s,B.s,A.name,B.name);return}CMP.tab=b.dataset.t;cmpRender()});
  $("#cmpBody").querySelectorAll("[data-al]").forEach(b=>b.onclick=()=>{CMP.align=b.dataset.al;cmpRender()});
  $("#cmpBody").querySelectorAll("[data-load]").forEach(b=>b.onclick=()=>{const I=b.dataset.load==="a"?A:B;if(I.id!=="cur"){const s=cmpState(I.id);if(s){replaceSt(s);K3.refit=true;render();toast(`${I.name} cargado en el editor`)}}cmpClose()})}
/* ---------- los dos en 3D, a la misma escala ---------- */
function cmp3DStart(a,b,na,nb){cmpClose();K3.cmp={a:cloneSt(a),b:cloneSt(b),na,nb};if(st.mode!=="3d"){st.mode="3d"}render();schedule3D();cmpBanner()}
function cmpBanner(){const el=$("#cmpBar");if(!K3.cmp){el.hidden=true;return}const esc=t=>String(t).replace(/</g,"&lt;");
  el.innerHTML=`<span><i style="background:${CMP_COL[0]}"></i>${esc(K3.cmp.na)}</span><span class="vs">vs</span><span><i style="background:${CMP_COL[1]}"></i>${esc(K3.cmp.nb)}</span><button class="btn" id="cmpExit">Salir de la comparación</button>`;
  el.hidden=false;$("#cmpExit").onclick=cmp3DExit}
function cmp3DExit(){if(!K3.cmp)return;K3.cmp=null;cmpBanner();K3.refit=true;schedule3D()}
function buildCompare(){const C=K3.cmp,keep=st,used=new Set();let gA,gB,dA;
  const fin=()=>{if(K3.asm){K3.asm.s-=1e5;stepAsm()}}; // el montaje animado se da por terminado: si no, las teclas del primero se quedarían a medio caer
  let dB;
  try{st=C.a;build3D();fin();gA=K3.group;dA=K3.dims;(K3.legUsed||[]).forEach(x=>used.add(x));K3.scene.remove(gA);K3.group=null;
      st=C.b;build3D();fin();gB=K3.group;dB=K3.dims;(K3.legUsed||[]).forEach(x=>used.add(x));K3.scene.remove(gB)}finally{st=keep}
  K3.legUsed=used;
  const P=new THREE.Group(),bA=new THREE.Box3().setFromObject(gA),bB=new THREE.Box3().setFromObject(gB),gap=1.2;
  // lado a lado, con los frontales alineados: así se ve qué teclado es más ancho y cuál tiene más fondo
  gA.position.x=-gap/2-bA.max.x;gB.position.x=gap/2-bB.min.x;gA.position.z=-bA.max.z;gB.position.z=-bB.max.z;
  P.add(gA,gB);const c=new THREE.Box3().setFromObject(P).getCenter(new THREE.Vector3());P.position.set(-c.x,0,-c.z);K3.scene.add(P);K3.group=P;
  [[gA,dA],[gB,dB]].forEach(([g,d],i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(d.w,.09).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:new THREE.Color(CMP_COL[i]),transparent:true,opacity:.6,depthWrite:false}));
    m.position.set(0,.006,d.d/2+.55);g.add(m)}); // raya de color delante de cada uno (en su propio sistema: el teclado está centrado en su grupo)
  P.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(P);K3.box=box;K3.dims={w:box.max.x-box.min.x,d:box.max.z-box.min.z,h:box.max.y};
  {const sc=K3.sun.shadow.camera,m=Math.max(K3.dims.w,K3.dims.d)/2+2.5;Object.assign(sc,{left:-m,right:m,top:m,bottom:-m});sc.updateProjectionMatrix()}
  K3.autoFrame=true;K3.anim=null;K3.cam.position.copy(camPos(K3.view||"iso"));K3.ctl.target.copy(camTarget());K3.ctl.update();K3.lastSize="cmp";K3.r.shadowMap.needsUpdate=true;K3.dirty=true}

/* ============ asistente: ¿qué quieres hacer hoy? ============ */
const WZ={step:0,mode:null,budget:120,color:null,feel:null};
const WZ_COLORS=[["negro","Negro","#1e1f22"],["blanco","Blanco","#efefef"],["gris","Gris / plata","#9a9da3"],["beige","Beige retro","#e4dcc8"],["rosa","Rosa / pastel","#f2b8c9"],["azul","Azul","#4f86d9"],["verde","Verde","#8fcfa6"],["morado","Morado","#8a6cd6"],["rojo","Rojo","#c8333a"],["igual","Me da igual",null]];
const WZ_ART={
 pre:`<svg viewBox="0 0 320 170" aria-hidden="true"><defs><linearGradient id="wzg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3e45"/><stop offset="1" stop-color="#1b1c20"/></linearGradient><linearGradient id="wzr" x1="0" x2="1"><stop offset="0" stop-color="#ff2d55"/><stop offset=".25" stop-color="#ffd60a"/><stop offset=".5" stop-color="#30d158"/><stop offset=".75" stop-color="#0ac8ff"/><stop offset="1" stop-color="#bf5af2"/></linearGradient></defs>
  <ellipse cx="160" cy="142" rx="130" ry="10" fill="#000" opacity=".45"/>
  <g transform="translate(36 52) skewX(-14)"><rect width="250" height="84" rx="9" fill="url(#wzg1)"/><rect x="8" y="78" width="234" height="3" rx="1.5" fill="url(#wzr)" opacity=".9"/>
  ${Array.from({length:4},(_,r)=>Array.from({length:14},(_,c)=>`<rect x="${10+c*16.6}" y="${8+r*17}" width="14" height="14" rx="2.5" fill="${(r+c)%7===0?'#9d5cff':'#2b2d33'}" stroke="#4a4d55" stroke-width=".8"/>`).join("")).join("")}</g>
  <rect x="226" y="18" width="70" height="26" rx="13" fill="#9d5cff"/><text x="261" y="35.5" font-size="12" font-weight="700" fill="#fff" text-anchor="middle" font-family="${FONT}">DE SERIE</text></svg>`,
 own:`<svg viewBox="0 0 320 170" aria-hidden="true"><defs><linearGradient id="wzg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dbe0"/><stop offset="1" stop-color="#8d9098"/></linearGradient></defs>
  <ellipse cx="160" cy="150" rx="130" ry="9" fill="#000" opacity=".45"/>
  <g transform="translate(30 104) skewX(-14)"><rect width="200" height="38" rx="8" fill="url(#wzg2)"/><rect x="8" y="6" width="184" height="26" rx="4" fill="#5d6068"/></g>
  <g transform="translate(40 66) skewX(-14)" opacity=".95"><rect width="180" height="22" rx="3" fill="#2a6b45"/>${Array.from({length:10},(_,c)=>`<rect x="${8+c*17}" y="5" width="11" height="11" rx="1.5" fill="#d9a43a"/>`).join("")}</g>
  <g transform="translate(232 40)"><rect x="0" y="18" width="38" height="30" rx="5" fill="#1d1d1f"/><rect x="6" y="6" width="26" height="18" rx="3" fill="#e53935"/><rect x="16" y="0" width="6" height="10" fill="#e53935"/><rect x="13" y="3" width="12" height="4" fill="#e53935"/></g>
  <g transform="translate(244 100)"><path d="M0 26 L6 0 H40 L46 26 Z" fill="#f2b8c9"/><path d="M8 6 H38 L41 20 H5 Z" fill="#f7cfdb"/></g>
  <path d="M226 60 C210 70 205 80 214 92" stroke="#9d5cff" stroke-width="2.5" fill="none" stroke-dasharray="4 4"/><path d="M240 112 C226 118 222 124 220 128" stroke="#9d5cff" stroke-width="2.5" fill="none" stroke-dasharray="4 4"/></svg>`};
function colDist(a,b){const A=[0,2,4].map(i=>parseInt(hex6(a).slice(i,i+2),16)),B=[0,2,4].map(i=>parseInt(hex6(b).slice(i,i+2),16));
  const rm=(A[0]+B[0])/2,dr=A[0]-B[0],dg=A[1]-B[1],db=A[2]-B[2];return Math.sqrt((2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db)/765}
function colScore(hexes){const t=WZ_COLORS.find(c=>c[0]===WZ.color);if(!t||!t[2])return .6;return Math.max(...hexes.filter(Boolean).map(h=>1-Math.min(1,colDist(h,t[2])*1.6)))}
function feelOk(type,prebuilt){if(WZ.feel==="tactil")return type==="T"?1:type==="C"||type==="ST"?.75:0;
  return type==="L"||type==="SL"?1:prebuilt&&(type==="HE"||type==="AO")?.9:0}
function keycapEst(b){return b<=90?[18,"set PBT básico"]:b<=160?[30,"set PBT doble inyección"]:b<=260?[45,"clon GMK de calidad"]:[70,"set premium (tipo GMK/PBTfans)"]}
const budgetFit=r=>r>1.0001?0:Math.max(0,1-Math.abs(.88-r)*1.5); // lo ideal: aprovechar ~85–95 % del presupuesto sin pasarse
function wzTarget(){const t=WZ_COLORS.find(c=>c[0]===WZ.color);return t&&t[2]}
function colFit(pairs){const t=wzTarget();if(!t)return .6;let s2=0,w=0;for(const [h,k] of pairs){if(!h)continue;s2+=k*near(h,t);w+=k}return w?Math.max(s2/w,Math.max(...pairs.filter(p=>p[0]).map(p=>near(p[0],t)))*.85):.6}
function diverse(list,n,key){const out=[],seen=new Map();const pool=list.slice().sort((x,y)=>y.sc-x.sc);
  while(out.length<n&&pool.length){pool.forEach(x=>{x.adj=x.sc;for(const o of out){if(o.grp===x.grp)x.adj-=99;if(o.brand===x.brand)x.adj-=.55;if(o.size===x.size)x.adj-=.2}});
    pool.sort((x,y)=>y.adj-x.adj);const x=pool.shift();if(x.adj<-50)break;out.push(x)}
  return out}
function wzPrebuilt(){const out=[];
  PRESETS.forEach(([b,m,c0],i)=>{if(!c0.price||c0.price>WZ.budget)return;const fo=feelOk(c0.sw.type||"L",true);if(!fo)return;
    [null,...(c0.vars||[])].forEach((v,vi)=>{if(vi===1)return;/* vars[0] es el color de serie, ya contado */const c=Object.assign({},c0,v||{}),th=c.theme,
      cf=colFit([[c.caseColor,.5],[th.alpha,.3],[th.mod,.2]]),bf=budgetFit(c.price/WZ.budget),pop=POPULAR_SW.has(swKey(c.sw)),metal=["alu","ecoat","brass"].includes(c.material);
      const sc=3.2*cf+1.6*bf+2*fo+(c.priceX?.25:0)+(c.sw.v?.15:0)+(metal&&WZ.budget>=110?.3:0)+(pop?.2:0);
      const why=[];if(wzTarget()&&cf>.72)why.push("muy cerca del color que pediste");else if(wzTarget()&&cf>.5)why.push("tonos parecidos a los que pediste");
      if(bf>.8)why.push(`aprovecha el ${Math.round(c.price/WZ.budget*100)} % del presupuesto`);else if(c.price<WZ.budget*.6)why.push(`te sobran ~${fmtE(WZ.budget-c.price)}`);
      if(fo===1)why.push(WZ.feel==="tactil"?"switch táctil de verdad":"switch lineal");if(metal)why.push("carcasa metálica");if(c.priceX)why.push("precio comprobado");if(pop)why.push("switch de los más vendidos");
      out.push({kind:"pre",i,vi:v?vi-1:undefined,sc,grp:"p"+i,brand:b,size:c.size,total:c.price,name:`${b} ${m}${v?` (${v.n})`:""}`,why,
        lines:[`Teclado de serie ${c.priceX?"":"aprox. "}${fmtE(c.price)}`,`${SIZES[c.size].l} · ${MATERIALS[c.material].n} · ${c.themeName}`,`Switches: ${c.sw.brand} ${c.sw.name} (${TYPES[c.sw.type]||"lineal"})`]})})});
  return diverse(out,3)}
function wzBestTheme(caseHex){const all=THEMES.concat(GMK),t=wzTarget();
  let best=all[0],bs=-1;for(const th of all){const s2=t?1-colDist(th[1].alpha,t)*.7-colDist(th[1].mod,t)*.3:harmony(th[1],caseHex)+(th[0]==="Carbón"?.05:0);if(s2>bs){bs=s2;best=th}}return best}
// keycaps con precio: packs de AliExpress con precio real; los GMK de la lista se cuentan como clon de calidad; los temas básicos según presupuesto
function wzPacks(){const L=[];ALI.forEach(p=>{const e=p[2]||{};if(e.price&&!/elige tú/i.test(p[0]))L.push({p,cost:e.price,n:`${p[0]} (AliExpress)`,q:.55})});
  GMK.forEach(p=>{const gp=gmkInfo(p[0]);L.push({p,cost:gp?gp.c:35,n:`clon de ${gp&&gp.m?gp.m:"GMK"} ${gmkKey(p[0])} (el original ronda ${gp&&gp.r?fmtE(gp.r):"—"})`,q:.7})});THEMES.forEach(p=>{L.push({p,cost:18,n:`set PBT básico «${p[0]}»`,q:.2});L.push({p,cost:30,n:`set PBT doble inyección «${p[0]}»`,q:.45})});return L}
function wzOwn(){const res=[],t=wzTarget(),PK=wzPacks(),B=WZ.budget,prem=B>=220;
  const sws=BASE_SW.map((s2,i)=>[s2,i]).filter(([s2])=>s2.eur&&!["HE","AO","EC"].includes(s2.type)&&!isOptical(s2)&&!/de serie/i.test(s2.name)&&feelOk(s2.type,false)>0)
    .map(([s2,i])=>{const pop=POPULAR_SW.has(swKey(s2));return{s2,i,pop,q:feelOk(s2.type,false)+(s2.v?.3:0)+(pop?.55:0)+(prem?Math.min(.35,s2.eur*.6):s2.eur<=.4?.15:0)}})
    .sort((x,y)=>y.q-x.q).slice(0,28);
  KITS.forEach((k,ki)=>{if(!k.v||k.price==null||/magn/i.test(k.hs||""))return;
    const model=kitState(ki,st),n=withSt(model,()=>keyCount(buildLayout(model.size,model.std==="iso").keys));
    const stabT=model.stab,stab=k.stab.inc===false||k.stab.inc==null?STAB_EUR[stabT]:0;
    const kq=(/gasket|leaf|o-ring|block/i.test(k.mount||"")?.3:0)+(["alu","brass"].includes(k.mat)?.3:0)+(k.knob?.05:0);
    let best=null;
    k.col.forEach(([cn,hx],ci)=>{const ck=t?near(hx,t):(isNeutral(hx)?.7:.55);
      const packs=PK.map(x=>({...x,ps:(t?.55*near(x.p[1].alpha,t)+.3*near(x.p[1].mod,t)+.15*near(x.p[1].accent,t):.5)*1.1+.9*harmony(x.p[1],hx)+x.q})).sort((x,y)=>y.ps-x.ps);
      for(const w of sws){const base=k.price+n*w.s2.eur+stab;if(base+11>B)continue;
        const pk=packs.find(x=>base+x.cost<=B);if(!pk)continue;const tot=base+pk.cost;
        const sc=2.6*ck+1.3*pk.ps+1.1*w.q+1.5*budgetFit(tot/B)+kq;
        if(!best||sc>best.sc){const why=[];if(t&&ck>.7)why.push(`carcasa ${cn.toLowerCase()} muy cerca del color pedido`);if(harmony(pk.p[1],hx)>.75)why.push("keycaps que pegan con la carcasa");
          if(w.pop)why.push("switch de los más vendidos");if(w.s2.v)why.push("specs del switch comprobadas");if(kq>=.3)why.push(/gasket/i.test(k.mount||"")?"montaje gasket":"buena construcción");
          if(budgetFit(tot/B)>.8)why.push(`aprovecha el ${Math.round(tot/B*100)} % del presupuesto`);
          best={kind:"own",ki,ci,si:w.i,stab:stabT,pack:pk.p,packCost:pk.cost,sc,grp:"k"+ki,brand:k.b,size:k.size,total:tot,name:`${k.b} ${k.m} (${cn})`,why,
          lines:[k.caseOnly?`Carcasa + PCB y placa aparte ${k.px?"":"≈ "}${fmtE(k.price)} · ${k.lay}`:`Kit barebone ${k.px?"":"≈ "}${fmtE(k.price)} · ${k.lay}, ${k.mount||"—"}`,`${n} × ${w.s2.brand} ${w.s2.name} (${TYPES[w.s2.type]}) a ${fmtE(w.s2.eur)} = ${fmtE(n*w.s2.eur)}`,
            stab?`Stabs ${STABS[stabT].c.toLowerCase()} ≈ ${fmtE(stab)}`:"Stabs incluidos en el kit",`Keycaps: ${pk.n} ≈ ${fmtE(pk.cost)}`]}}}});
    if(best)res.push(best)});
  return diverse(res,3)}
function wzApply(r){
  if(r.kind==="pre"){applyPreset(r.i,r.vi)}
  else{const k=KITS[r.ki];KITCOL[k.m]=r.ci;applyKit(r.ki);const s2=BASE_SW[r.si];st.sw=Object.assign({},s2);st.plat="mx";
    st.stab=r.stab;
    const th=r.pack||wzBestTheme(k.col[r.ci][1]);if(!(th[2]&&th[2].profile))st.profile="cherry";
    applyPack(th);
    if(r.packCost){st.kcPrice=r.packCost;if(packKind(th[0])!=="ali")st.capMat="PBT"}
    st.name=`Mi ${k.b} ${k.m}`}
  st.mode="3d";render();wzClose();toast("Teclado preparado: ahora puedes cambiar lo que quieras")}
function wzOpen(){WZ.step=0;WZ.mode=null;$("#wz").hidden=false;wzRender();setTimeout(()=>{const f=$("#wz").querySelector("button.card,button.opt");f&&f.focus()},30)}
function wzClose(){$("#wz").hidden=true;store.set("keeblab-wz-seen",1)}
function wzRender(){const B=$("#wzBody");
  const dots=n=>`<div class="dots">${[1,2,3].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</div>`;
  const foot=(next)=>`<div class="foot"><button class="btn" data-wz="back">← Atrás</button>${next?`<button class="btn primary" data-wz="next">${next}</button>`:""}</div>`;
  if(WZ.step===0){B.innerHTML=`<h3 id="wzT">¿Qué quieres hacer hoy?</h3><p class="sub">Responde 3 preguntas y te preparamos un teclado que no pase de tu presupuesto.</p>
    <div class="cards"><button class="card" data-mode="pre">${WZ_ART.pre}<div class="cb"><b>Mirar una build pre-hecha</b><p>Teclados de marca listos para usar: te enseñamos los que mejor encajan con tu presupuesto, tus colores y el tacto que buscas.</p><span class="go">Seleccionar</span></div></button>
    <button class="card" data-mode="own">${WZ_ART.own}<div class="cb"><b>Hacer mi propia build</b><p>Kit barebone + switches + stabs + keycaps: montamos la combinación que más rinde con tu dinero y luego la tocas a tu gusto.</p><span class="go">Seleccionar</span></div></button></div>
    <p style="text-align:center;margin:16px 0 0"><button class="btn" data-wz="test" style="width:auto">${ico("keyboard")}¿Ya tienes teclado? Pruébalo tecla a tecla</button></p>`}
  else if(WZ.step===1){const max=WZ.mode==="pre"?300:450,min=WZ.mode==="pre"?25:60;WZ.budget=Math.max(min,Math.min(max,WZ.budget));
    B.innerHTML=`${dots(1)}<h3 id="wzT">¿Qué presupuesto tienes?</h3><p class="sub">Máximo en euros${WZ.mode==="own"?", contando también keycaps aproximadas":""}.</p>
    <div class="bud"><input type="range" id="wzR" min="${min}" max="${max}" step="5" value="${WZ.budget}" aria-label="Presupuesto"><output id="wzO">${fmtE(WZ.budget)}</output></div>
    <div class="opts">${(WZ.mode==="pre"?[[50,"Para empezar"],[100,"Calidad-precio"],[150,"Gama media"],[200,"Gama alta"]]:[[90,"Para empezar"],[150,"Calidad-precio"],[220,"Gama media-alta"],[320,"Sin escatimar"]]).map(([v,l])=>`<button class="opt" data-bud="${v}" aria-pressed="${WZ.budget===v}"><b>Hasta ${v} €</b><small>${l}</small></button>`).join("")}</div>${foot("Siguiente →")}`}
  else if(WZ.step===2){B.innerHTML=`${dots(2)}<h3 id="wzT">¿Colores?</h3><p class="sub">El tono principal que te gustaría ver en la carcasa y las teclas.</p>
    <div class="opts">${WZ_COLORS.map(([id,n,h])=>`<button class="opt" data-col="${id}" aria-pressed="${WZ.color===id}"><b>${h?`<span class="sw" style="background:${h}"></span>`:ico("dices")}${n}</b></button>`).join("")}</div>${foot()}`}
  else if(WZ.step===3){B.innerHTML=`${dots(3)}<h3 id="wzT">¿Sonido táctil o lineal?</h3><p class="sub">Cómo quieres que se sienta y suene cada pulsación.</p>
    <div class="opts" style="grid-template-columns:1fr 1fr"><button class="opt" data-feel="tactil" aria-pressed="${WZ.feel==="tactil"}"><b>Táctil</b><small>Notas un pequeño "bump" al pulsar. Suena más marcado, ideal para escribir.</small></button>
    <button class="opt" data-feel="lineal" aria-pressed="${WZ.feel==="lineal"}"><b>Lineal</b><small>Recorrido suave de arriba abajo, sin bump. Sonido más redondo, típico para jugar.</small></button></div>${foot()}`}
  else{const r=WZ.mode==="pre"?wzPrebuilt():wzOwn();
    const minTxt=()=>{if(WZ.mode==="pre"){const m=Math.min(...PRESETS.filter(p=>p[2].price&&feelOk(p[2].sw.type||"L",true)).map(p=>p[2].price));return`El teclado de serie más barato con ese tacto ronda ${fmtE(m)}.`}
      return"Prueba a subir el presupuesto: un kit económico + switches + keycaps empieza en unos 90–100 €."};
    B.innerHTML=`<h3 id="wzT">${r.length?"Tu teclado":"No llega con ese presupuesto"}</h3><p class="sub">${r.length?`Hasta ${fmtE(WZ.budget)} · ${WZ_COLORS.find(c=>c[0]===WZ.color)[1].toLowerCase()} · ${WZ.feel==="tactil"?"táctil":"lineal"}. Precios aproximados de tiendas de España/UE (nov. 2026).`:minTxt()}</p>
    <div class="res">${r.map((x,j)=>`<div class="ri${j?"":" best"}"><div class="top"><b>${j?"":ico("star","star")}${x.name}</b><span>≈ ${fmtE(x.total)}</span></div><ul>${x.lines.map(l=>`<li>${l}</li>`).join("")}</ul>${x.why&&x.why.length?`<p class="why">${x.why.slice(0,4).map(w=>`<span>${w}</span>`).join("")}</p>`:""}<button class="btn${j?"":" primary"}" data-pick="${j}">${j?"Usar esta opción":"Preparar este teclado"}</button></div>`).join("")}</div>
    <div class="foot"><button class="btn" data-wz="back">← Cambiar respuestas</button><button class="btn" data-wz="restart">Empezar de nuevo</button></div>`;
    WZ.res=r}
  const rg=$("#wzR");if(rg)rg.addEventListener("input",()=>{WZ.budget=+rg.value;$("#wzO").textContent=fmtE(WZ.budget);B.querySelectorAll("[data-bud]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.bud===WZ.budget)))});
}
function wzInit(){
  $("#wzB").addEventListener("click",wzOpen);$("#wzX").addEventListener("click",wzClose);
  $("#wz").addEventListener("click",e=>{if(e.target.id==="wz")wzClose();const t=e.target.closest("button");if(!t)return;
    if(t.dataset.mode){WZ.mode=t.dataset.mode;WZ.budget=WZ.mode==="pre"?100:150;WZ.step=1}
    else if(t.dataset.bud){WZ.budget=+t.dataset.bud;WZ.step=2}
    else if(t.dataset.col){WZ.color=t.dataset.col;WZ.step=3}
    else if(t.dataset.feel){WZ.feel=t.dataset.feel;WZ.step=4}
    else if(t.dataset.pick){wzApply(WZ.res[+t.dataset.pick]);return}
    else if(t.dataset.wz==="next")WZ.step++;
    else if(t.dataset.wz==="back")WZ.step=Math.max(0,WZ.step-1);
    else if(t.dataset.wz==="restart"){WZ.step=0}
    else if(t.dataset.wz==="test"){wzClose();tsOpen();return}
    else return;
    wzRender()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#wz").hidden)wzClose()});
}

/* ============ probador de teclado ============ */
const TS_CODE={esc:"Escape",prtsc:"PrintScreen",scrlk:"ScrollLock",pause:"Pause",grave:"Backquote",minus:"Minus",equal:"Equal",bksp:"Backspace",tab:"Tab",
  lbracket:"BracketLeft",rbracket:"BracketRight",backslash:"Backslash",nonus_hash:"Backslash",nonus_bslash:"IntlBackslash",caps:"CapsLock",semicolon:"Semicolon",quote:"Quote",enter:"Enter",
  lshift:"ShiftLeft",rshift:"ShiftRight",comma:"Comma",period:"Period",slash:"Slash",lctrl:"ControlLeft",lwin:"MetaLeft",lalt:"AltLeft",space:"Space",ralt:"AltRight",rwin:"MetaRight",
  menu:"ContextMenu",rctrl:"ControlRight",ins:"Insert",home:"Home",pgup:"PageUp",del:"Delete",end:"End",pgdn:"PageDown",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",
  numlk:"NumLock",kpslash:"NumpadDivide",kpstar:"NumpadMultiply",kpminus:"NumpadSubtract",kpplus:"NumpadAdd",kpenter:"NumpadEnter",kpdot:"NumpadDecimal"};
for(let i=0;i<10;i++){TS_CODE[String(i)]="Digit"+i;TS_CODE["kp"+i]="Numpad"+i}
for(let i=1;i<=12;i++)TS_CODE["f"+i]="F"+i;
for(const c of "abcdefghijklmnopqrstuvwxyz")TS_CODE[c]="Key"+c.toUpperCase();
const TS_KNOB=new Set(["AudioVolumeUp","AudioVolumeDown","AudioVolumeMute"]);
const TS={on:false,size:"65",iso:true,lang:"es",keys:[],byCode:new Map(),S:{},held:new Map(),max:0,log:[],extra:new Set(),CH:40};
function tsLabel(k){if(k.id==="knob")return["Rueda"];if(k.id==="screen")return["Pantalla"];if(k.id==="space")return["Espacio"];
  const L=legendFor(k.id,TS.lang,TS.iso);if(!L)return[k.id];if(L.t==="sym")return L.s?[L.s,L.b]:[L.b];return[L.t==="mod"||L.t==="arrow"?L.m:L.b]}
function tsName(k){const l=tsLabel(k);return l.length>1?l.join(" "):l[0]}
function tsBuild(){
  const {keys,W,H}=buildLayout(TS.size,TS.iso);TS.keys=keys;TS.byCode=new Map();TS.S={};TS.held.clear();TS.max=0;TS.log=[];TS.extra.clear();
  keys.forEach(k=>{TS.S[k.id]={n:0,ch:0,last:0,up:0,nd:k.id==="fn"||k.id==="screen"};const c=TS_CODE[k.id];if(c){if(!TS.byCode.has(c))TS.byCode.set(c,[]);TS.byCode.get(c).push(k.id)}});
  const U=54,P=10,svg=$("#tsKb");svg.setAttribute("viewBox",`0 0 ${W*U+2*P} ${H*U+2*P}`);svg.textContent="";
  const NS="http://www.w3.org/2000/svg",mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const q in a)e.setAttribute(q,a[q]);p.appendChild(e);return e};
  const df=mk("defs",{},svg),pt=mk("pattern",{id:"tsHatch",width:6,height:6,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},df);mk("rect",{width:6,height:6,fill:"#1d1a28"},pt);mk("rect",{width:3,height:6,fill:"#29253a"},pt);
  keys.forEach(k=>{const g=mk("g",{class:"tk","data-id":k.id},svg),x=P+k.x*U,y=P+k.y*U,gp=2.5;
    const body=k.iso?mk("path",{class:"c",d:`M${x+gp} ${y+gp}H${x+1.5*U-gp}V${y+2*U-gp}H${x+.25*U+gp}V${y+U-gp}H${x+gp}Z`,fill:"#1d1a28",stroke:"#3a3550","stroke-width":1.4,"stroke-linejoin":"round"},g)
      :mk("rect",{class:"c",x:x+gp,y:y+gp,width:k.w*U-2*gp,height:k.h*U-2*gp,rx:k.id==="knob"?(k.w*U-2*gp)/2:7,fill:"#1d1a28",stroke:"#3a3550","stroke-width":1.4},g);
    if(k.iso)body.setAttribute("class","c"); // misma regla de color que los rect
    const lab=tsLabel(k),iw=(k.iso?1.25:k.w)*U-14;let fs=lab[0].length>3?10.5:13;const est=Math.max(...lab.map(s=>s.length))*fs*.6;if(est>iw)fs=Math.max(7.5,fs*iw/est);
    lab.forEach((s,i)=>{const t=mk("text",{x:x+(k.iso?.25*U+1.25*U/2:k.w*U/2),y:y+(k.h*U)/2+(k.iso?-U/2:0)+fs*.36+(i-(lab.length-1)/2)*(fs+2),"text-anchor":"middle","font-size":fs,"font-weight":600,fill:"#cfc9e6","font-family":FONT},g);t.textContent=s});
    const b=mk("text",{class:"cnt",x:x+(k.iso?1.5:k.w)*U-7,y:y+13,"text-anchor":"end","font-size":9.5,fill:"#8f88aa","font-family":FONT},g);b.textContent="";
    k._g=g;k._b=b;if(TS.S[k.id].nd)g.classList.add("nd");
    g.querySelector(".c").setAttribute("class","c");});
  tsStats();tsLog();
}
function tsPaint(id){const k=TS.keys.find(q=>q.id===id);if(!k||!k._g)return;const s=TS.S[id],g=k._g;
  g.classList.toggle("ok",s.n>0);g.classList.toggle("down",[...TS.held.values()].some(v=>v.includes(id)));g.classList.toggle("chat",s.ch>0);
  k._b.textContent=s.n>1?"×"+s.n:"";k._b.setAttribute("fill",s.ch?"#ffb020":"#8f88aa")}
function tsStats(){
  const det=TS.keys.filter(k=>!TS.S[k.id].nd),ok=det.filter(k=>TS.S[k.id].n>0).length,ch=det.filter(k=>TS.S[k.id].ch>0),pct=det.length?Math.round(ok/det.length*100):0;
  $("#tsStats").innerHTML=`<div class="st ${ok===det.length&&ok?"ok":""}"><b>${ok} / ${det.length}</b><span>Teclas que funcionan</span><div class="bar"><i style="width:${pct}%"></i></div></div>
    <div class="st"><b>${det.length-ok}</b><span>Sin probar</span></div>
    <div class="st"><b>${TS.held.size}</b><span>Pulsadas ahora</span></div>
    <div class="st"><b>${TS.max}</b><span>Máx. a la vez (rollover)</span></div>
    <div class="st ${ch.length?"warn":""}"><b>${ch.length}</b><span>Con doble pulsación</span></div>`;
  const miss=det.filter(k=>!TS.S[k.id].n),mb=$("#tsMiss");mb.textContent="";
  ch.forEach(k=>{const e=document.createElement("span");e.className="c";e.textContent=`${tsName(k)} · chatter ×${TS.S[k.id].ch}`;mb.appendChild(e)});
  miss.slice(0,120).forEach(k=>{const e=document.createElement("span");e.textContent=tsName(k);mb.appendChild(e)});
  $("#tsDone").innerHTML=!miss.length&&det.length?`<div class="done">✓ Todas las teclas responden${ch.length?", pero hay "+ch.length+" con doble pulsación (en naranja)":""}.</div>`:"";
}
function tsLog(){const box=$("#tsLog");box.innerHTML=TS.log.length?"":`<p class="hint" style="margin:0">Pulsa cualquier tecla…</p>`;
  TS.log.slice(-60).reverse().forEach(r=>{const d=document.createElement("div");if(r.cls)d.className=r.cls;[r.ev,r.code,r.name,r.ms].forEach(s=>{const sp=document.createElement("span");sp.textContent=s;d.appendChild(sp)});box.appendChild(d)})}
function tsAddLog(ev,e,ids,ms,cls){TS.log.push({ev,code:e.code||"(sin código)",name:ids&&ids.length?ids.map(id=>tsName(TS.keys.find(k=>k.id===id))).join(" / "):(e.key&&e.key!=="Unidentified"?e.key+" · fuera de este layout":"fuera de este layout"),ms:ms||"",cls});if(TS.log.length>300)TS.log.splice(0,100)}
function tsIds(e){let ids=TS.byCode.get(e.code)||[];
  if(TS_KNOB.has(e.code)&&TS.S.knob)ids=["knob"];
  if(e.code==="Enter"&&ids.length===0&&TS.S.kpenter)ids=["kpenter"];
  return ids}
function tsDown(e){if(!TS.on)return;e.preventDefault();e.stopPropagation();
  if(e.repeat)return;
  const ids=tsIds(e),now=performance.now();let cls="";
  ids.forEach(id=>{const s=TS.S[id];if(s.up&&now-s.up<TS.CH){s.ch++;cls="x"}s.n++;s.last=now});
  TS.held.set(e.code||e.key,ids);TS.max=Math.max(TS.max,TS.held.size);
  if(!ids.length)TS.extra.add(e.code);
  tsAddLog("▼",e,ids,cls?"chatter":"",cls);ids.forEach(tsPaint);tsStats();tsLog()}
function tsUp(e){if(!TS.on)return;e.preventDefault();e.stopPropagation();
  const key=e.code||e.key,ids=TS.held.get(key)||tsIds(e),now=performance.now();
  if(!TS.held.has(key)){ // algunas teclas (Impr Pant en Windows, rueda) solo mandan "soltar"
    ids.forEach(id=>{TS.S[id].n++;TS.S[id].last=now})}
  let ms="";ids.forEach(id=>{const s=TS.S[id];if(s.last)ms=Math.round(now-s.last)+" ms";s.up=now});
  TS.held.delete(key);tsAddLog("▲",e,ids,ms,"u");ids.forEach(tsPaint);tsStats();tsLog()}
function tsClearHeld(){if(!TS.held.size)return;const ids=[...TS.held.values()].flat();TS.held.clear();ids.forEach(tsPaint);tsStats()}
function tsSync(){$("#tsSize").value=TS.size;setPressed($("#tsStd"),TS.iso?"iso":"ansi");setPressed($("#tsLang"),TS.lang)}
const testerInURL=()=>new URLSearchParams(location.search).has("probar");
function tsOpen(fromLoad){
  if(!TS.on){TS.size=st.size;TS.iso=st.std==="iso";TS.lang=st.lang}
  TS.on=true;$("#tester").hidden=false;document.body.style.overflow="hidden";
  $("#tsTouch").hidden=!(matchMedia("(pointer:coarse)").matches&&!matchMedia("(pointer:fine)").matches);
  tsSync();tsBuild();if(document.activeElement)document.activeElement.blur();
  if(!fromLoad&&!testerInURL()){try{const u=new URL(location.href);u.hash="b="+encodeState(st);history.replaceState(history.state,"",u.href);u.searchParams.set("probar","");history.pushState({...history.state,keeblabTester:true},"",u.href)}catch(e){}}
  document.title="Probador de teclado · KeebLab"}
function tsClose(fromPop){if(!TS.on)return;TS.on=false;$("#tester").hidden=true;document.body.style.overflow="";document.title=tsClose.title||document.title;
  if(!fromPop){if(testerInURL()&&history.state?.keeblabTester){history.back()}else{try{const u=new URL(location.href);u.searchParams.delete("probar");history.replaceState(history.state,"",u.href)}catch(e){}}}
  render()}
function tsInit(){
  tsClose.title=document.title;
  const sel=$("#tsSize");Object.keys(SIZES).forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=SIZES[k].l;sel.appendChild(o)});
  sel.addEventListener("change",()=>{TS.size=sel.value;sel.blur();tsBuild()});
  $("#tsStd").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;TS.iso=b.dataset.v==="iso";b.blur();tsSync();tsBuild()});
  $("#tsLang").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;TS.lang=b.dataset.v;b.blur();tsSync();tsBuild()});
  $("#tsReset").addEventListener("click",e=>{e.currentTarget.blur();tsBuild();toast("Contadores a cero")});
  $("#tsBack").addEventListener("click",()=>tsClose());
  $("#testB").addEventListener("click",()=>tsOpen());
  $("#cmpOpenB").addEventListener("click",cmpOpen);$("#cmpX").addEventListener("click",cmpClose);
  $("#cmp").addEventListener("click",e=>{if(e.target.id==="cmp")cmpClose()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#cmp").hidden)cmpClose()});
  window.addEventListener("keydown",tsDown,true);
  { // escribir con tu teclado real hace que las teclas del 3D se hundan
    const ids=e=>{if(TS.on||st.mode!=="3d"||e.ctrlKey||e.metaKey||e.altKey)return[];const t=e.target;if(t&&t.closest&&t.closest("input,textarea,select,[contenteditable]"))return[];
      const out=[];for(const k of buildLayout(st.size,st.std==="iso").keys)if(TS_CODE[k.id]===e.code)out.push(k.id);return out};
    window.addEventListener("keydown",e=>{const L=ids(e);if(!L.length)return;if(e.code==="Space"&&(e.target===document.body||e.target===document.documentElement))e.preventDefault();if(!e.repeat)L.forEach(id=>press3D(id,true))});
    window.addEventListener("keyup",e=>{if(st.mode!=="3d"||!K3.press)return;for(const k of buildLayout(st.size,st.std==="iso").keys)if(TS_CODE[k.id]===e.code)press3D(k.id,false)});
    window.addEventListener("blur",()=>{if(K3.press)for(const id of K3.press.keys())press3D(id,false)})}
  $("#kanaCol").addEventListener("input",e=>{st.kanaCol=e.target.value;render()});$("#kanaColX").addEventListener("click",()=>{st.kanaCol="";render()});window.addEventListener("keyup",tsUp,true);
  window.addEventListener("blur",tsClearHeld);
  window.addEventListener("popstate",()=>{if(testerInURL())tsOpen(true);else tsClose(true)});
}

/* ============ interfaz móvil ============ */
const MOBQ=matchMedia("(max-width:900px)"),COARSE=matchMedia("(pointer:coarse)");
function isMobile(){return MOBQ.matches||(COARSE.matches&&Math.min(screen.width,screen.height)<=600)} // estrecho, o móvil girado en horizontal
const MSECS=[["secBuild","tag","Marcas"],["secKits","package","Kits"],["secKb","keyboard","Teclado"],["secCase","rectangle-horizontal","Carcasa"],["secSw","circle-dot","Switches"],["secCaps","palette","Keycaps"],["secPaint","sparkles","Artisans"]];
const MOB={sec:null};
function mobSheet(id){
  const side=$("#side"),open=!!id&&MOB.sec!==id;MOB.sec=open?id:null;
  side.classList.toggle("open",open);document.documentElement.classList.toggle("sheet",open);
  document.querySelectorAll("#side details.ctl").forEach(d=>{const on=d.id===MOB.sec;d.classList.toggle("act",on);if(on)d.open=true});
  document.querySelectorAll("#mnav button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.s===MOB.sec)));
  if(open){const m=MSECS.find(x=>x[0]===id);$("#mTitle").textContent=m?m[2]:"";side.scrollTop=0;
    if(window.scrollY>40)window.scrollTo({top:0,behavior:"smooth"})} // que el teclado quede a la vista encima del panel
  if(K3.ok)setTimeout(()=>{resize3D();K3.dirty=true},300)}
function applyMob(){const m=isMobile(),was=document.documentElement.classList.contains("mob");
  document.documentElement.classList.toggle("mob",m);
  if(!m&&was){$("#side").classList.remove("open");document.documentElement.classList.remove("sheet");document.querySelectorAll("#side details.ctl").forEach(d=>d.classList.remove("act"));MOB.sec=null}
  if(m!==was&&K3.ok)setTimeout(()=>{resize3D();K3.dirty=true},50)}
function mobInit(){
  const nav=$("#mnav");
  MSECS.forEach(([id,ic,n])=>{if(!document.getElementById(id))return;const b=document.createElement("button");b.dataset.s=id;b.setAttribute("aria-pressed","false");
    b.innerHTML=`<span class="i" aria-hidden="true">${ico(ic)}</span>`;b.append(n);b.addEventListener("click",()=>mobSheet(id));nav.appendChild(b)});
  $("#mClose").addEventListener("click",()=>mobSheet(null));
  { // deslizar el panel hacia abajo para cerrarlo
    let y0=null;const h=$("#mhead");
    h.addEventListener("touchstart",e=>{y0=e.touches[0].clientY},{passive:true});
    h.addEventListener("touchmove",e=>{if(y0==null)return;const dy=e.touches[0].clientY-y0;if(dy>0)$("#side").style.transform=`translateY(${dy}px)`},{passive:true});
    h.addEventListener("touchend",e=>{if(y0==null)return;const dy=e.changedTouches[0].clientY-y0;$("#side").style.transform="";y0=null;if(dy>70)mobSheet(null)})}
  $("#verM").textContent=VERSION;
  if(COARSE.matches)$("#hint3d").textContent="Arrastra para girar · pellizca para zoom · dos dedos para mover";
  [MOBQ,COARSE].forEach(q=>q.addEventListener?q.addEventListener("change",applyMob):q.addListener(applyMob));
  window.addEventListener("orientationchange",()=>setTimeout(applyMob,200));
  applyMob()}

/* ============ movimiento: curvas de easings.net ============ */
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const EASE={
  outQuint:x=>1-Math.pow(1-x,5),
  outExpo:x=>x===1?1:1-Math.pow(2,-10*x),
  outCubic:x=>1-Math.pow(1-x,3),
  inOutCubic:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,
  outBack:(x,c1=1.70158)=>{const c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)}};
const KANIM={until:0,k3:true,sig:"",m3:"full",sig3:""}; // la primera vez que abres el 3D también se monta
function kickAnim(){KANIM.until=performance.now()+320;KANIM.fade=KANIM.until;KANIM.k3=true;KANIM.m3="full"}
function capsAnim(){if(KANIM.m3!=="full")KANIM.m3="caps"} // cambian las keycaps: se ven colocándose sobre los switches
function fadeAnim(){KANIM.fade=performance.now()+260} // cambios de color/material: fundido sin que caigan las teclas
// acordeones que se abren y cierran suaves (en vez de saltar)
function accInit(){
  document.addEventListener("click",e=>{const sm=e.target.closest("details.ctl>summary,details.sub>summary");if(!sm)return;const d=sm.parentElement;
    if(RM.matches||!d.animate||(document.documentElement.classList.contains("mob")&&d.classList.contains("ctl")))return;
    e.preventDefault();if(d._an){d._an.cancel();d._an=null}
    const start=d.offsetHeight,closedH=sm.offsetHeight+(d.offsetHeight-d.clientHeight),closing=d.open;d.style.overflow="hidden";
    if(!closing){d.open=true;const end=d.scrollHeight+(d.offsetHeight-d.clientHeight);
      d._an=d.animate({height:[start+"px",end+"px"]},{duration:560,easing:"cubic-bezier(.16,1,.3,1)"});
      [...d.children].filter(c=>c!==sm).forEach(c=>c.animate({opacity:[0,1],transform:["translateY(-8px)","none"]},{duration:480,delay:70,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"}))}
    else d._an=d.animate({height:[start+"px",closedH+"px"]},{duration:380,easing:"cubic-bezier(.65,0,.35,1)"});
    d._an.onfinish=()=>{if(closing)d.open=false;d.style.overflow="";d._an=null};
    d._an.oncancel=()=>{d.style.overflow=""}},true)}
// teclas que caen en su sitio al cambiar de teclado, pack o tamaño (2D)
function kbAnim(){const sig=[st.size,st.std,st.floating,st.view].join("|");if(sig!==KANIM.sig){KANIM.sig=sig;KANIM.until=Math.max(KANIM.until,performance.now()+320)}
  if(RM.matches||performance.now()>KANIM.until)return;const pos={};buildLayout(st.size,st.std==="iso").keys.forEach(k=>pos[k.id]=k);
  $("#kb").querySelectorAll("g[data-id]").forEach(g=>{const k=pos[g.getAttribute("data-id")];if(!k)return;g.style.setProperty("--d",Math.round(k.x*11+k.y*30)+"ms");g.classList.add("kin")})}
// y en 3D las keycaps bajan sobre los switches con un pequeño rebote
function drop3D(){if(!KANIM.k3||RM.matches||!K3.group||st.view==="switches")return;KANIM.k3=false;const L=[];
  K3.group.traverse(o=>{if(o.isMesh&&o.userData&&o.userData.kid)L.push(o)});if(!L.length)return;
  let x0=1e9,x1=-1e9;L.forEach(o=>{x0=Math.min(x0,o.position.x);x1=Math.max(x1,o.position.x)});
  K3.drop={s:performance.now()+80,L:L.map(o=>({o,y:o.position.y,d:(o.position.x-x0)/((x1-x0)||1)*380+(o.position.z+3)*28+Math.random()*40}))};
  L.forEach(o=>o.position.y+=.7);K3.dirty=true}
/* montaje en 3D: carcasa vacía → switches fila a fila → keycaps (o solo keycaps si cambias el set) */
function asmOrder(pts){ // orden de colocación: de la fila de arriba a la de abajo y de izquierda a derecha
  let x0=1e9,x1=-1e9;pts.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0])});
  const rows=[...new Set(pts.map(p=>Math.round(p[1]*4)/4))].sort((a,b)=>a-b),R=rows.length||1;
  return p=>(rows.indexOf(Math.round(p[1]*4)/4)+(p[0]-x0)/((x1-x0)||1)*.92)/R}
function assemble3D(){const mode=KANIM.m3;KANIM.m3=null;if(!mode||RM.matches||!K3.group)return;K3.press&&K3.press.clear();
  const caps=[];K3.group.traverse(o=>{if(o.isMesh&&o.userData&&o.userData.kid)caps.push(o)});
  const doSw=mode==="full"&&K3.swInst.length,doCaps=st.view!=="switches"&&caps.length;if(!doSw&&!doCaps)return;
  const A={s:performance.now(),mode,sw:[],st:[],caps:[]},M=new THREE.Matrix4(),n=caps.length||(K3.swInst[0].count/(K3.swInst[0].userData.np||1));
  let tCaps=120;
  if(doSw){const T=Math.min(2600,700+n*15),t0=420,base=K3.swInst[0].userData.items.filter((_,i)=>i%K3.swInst[0].userData.np===0),ord=asmOrder(base.map(q=>[q.x,q.z]));
    const del=base.map(q=>t0+ord([q.x,q.z])*T+((q.x*7.3+q.z*3.1)%1+1)%1*40);
    M.makeScale(0,0,0);
    K3.swInst.forEach(im=>{const np=im.userData.np||1;for(let i=0;i<im.count;i++)im.setMatrixAt(i,M);im.instanceMatrix.needsUpdate=true;A.sw.push({im,np,d:del})});
    K3.stabG.forEach(g=>{A.st.push({g,y:g.position.y,d:t0+ord([g.position.x,g.position.z])*T+60});g.visible=false});
    tCaps=t0+T+420}
  if(doCaps){const T=Math.min(2400,600+n*13),ord=asmOrder(caps.map(o=>[o.position.x,o.position.z]));
    caps.forEach(o=>{A.caps.push({o,y:o.position.y,rx:o.rotation.x,rz:o.rotation.z,tx:(Math.random()-.5)*.34,tz:(Math.random()-.5)*.26,d:tCaps+ord([o.position.x,o.position.z])*T+Math.random()*30});o.visible=false})}
  K3.asm=A;K3.dirty=true}
// coloca una pieza de switch: centro del switch + desplazamiento escalado (así el switch entero se aplasta/estira como una unidad)
const SWM={M:null,Q:null,P:null,S:null,Z:null};
function swSet(im,i,dy,sx,sy,press){if(!SWM.M){SWM.M=new THREE.Matrix4();SWM.Q=new THREE.Quaternion();SWM.P=new THREE.Vector3();SWM.S=new THREE.Vector3();SWM.Z=new THREE.Vector3(0,0,1)}
  const q=im.userData.items[i],mv=im.userData.mv;let oy=q.oy*sy,scy=sy;
  if(press){if(mv===1)oy-=press;else if(mv===2){const k=Math.max(.35,1-press/.235);oy=q.oy;scy=k}} // stem baja; muelle se comprime
  SWM.P.set(q.x+q.ox*sx,q.y+dy+oy,q.z+q.oz*sx);SWM.Q.setFromAxisAngle(SWM.Z,q.rz);SWM.S.set(sx,scy,sx);SWM.M.compose(SWM.P,SWM.Q,SWM.S);im.setMatrixAt(i,SWM.M)}
function stepAsm(){const A=K3.asm;if(!A)return false;const t=performance.now()-A.s;let done=true;
  for(const L of A.sw){const {im,np,d}=L;for(let i=0;i<im.count;i++){const u=Math.min(1,Math.max(0,(t-d[(i/np)|0])/460));if(u<1)done=false;
      if(u<=0){swSet(im,i,0,0,0);continue}
      const f=Math.min(1,u/.62),k=.55+.45*EASE.outQuint(Math.min(1,u*1.8)),v=u>.62?(u-.62)/.38:0,sq=v?.085*Math.sin(v*Math.PI)*(1-v*.35):0; // cae, "clic" al encajar en la placa y recupera
      swSet(im,i,.42*(1-EASE.inOutCubic(f)),k*(1+sq*.45),k*(1-sq))}
    im.instanceMatrix.needsUpdate=true}
  for(const q of A.st){const u=Math.min(1,Math.max(0,(t-q.d)/480));if(u<1)done=false;q.g.visible=u>0;q.g.position.y=q.y+.4*(1-EASE.outBack(u,1.1))}
  for(const q of A.caps){const u=Math.min(1,Math.max(0,(t-q.d)/560));if(u<1)done=false;q.o.visible=u>0;q.o.position.y=q.y+.55*(1-EASE.outBack(u,.85));
    const w=Math.pow(1-u,2.2)*Math.cos(u*Math.PI*2.6);q.o.rotation.x=q.rx+q.tx*w;q.o.rotation.z=q.rz+q.tz*w} // la keycap cae algo ladeada y se asienta con un pequeño vaivén
  if(done){K3.asm=null;K3.r.shadowMap.needsUpdate=true}
  return true}
/* pulsar teclas en 3D: clic en una keycap o escribir con tu teclado real; baja el recorrido del switch y vuelve con rebote */
function press3D(id,down){if(!K3.ok||!K3.group||K3.asm||st.mode!=="3d")return;if(!K3.press)K3.press=new Map();
  const now=performance.now(),p=K3.press.get(id);
  if(down){if(p&&p.down)return;const L=[];K3.group.traverse(o=>{if(o.userData&&o.userData.kid===id){if(o.userData.y0==null)o.userData.y0=o.position.y;L.push(o)}});
    const sg=K3.stabG.find(g=>g.userData.stab===id),mv=sg?sg.children.filter(c=>c.userData.mv):[];mv.forEach(c=>{if(c.userData.y0==null)c.userData.y0=c.position.y});
    K3.press.set(id,{down:true,t0:now,a0:p?pressAmt(p,now):0,L,mv,j:K3.swIdx?K3.swIdx[id]:null})}
  else if(p&&p.down){p.aUp=pressAmt(p,now);p.down=false;p.tUp=now}
  K3.dirty=true}
function pressAmt(p,now){if(p.down){const u=Math.min(1,(now-p.t0)/75);return p.a0+(1-p.a0)*EASE.outCubic(u)}
  const r=(now-p.tUp)/1000;return p.aUp*Math.exp(-r*11)*Math.cos(r*16)}
function stepPress(){const P=K3.press;if(!P||!P.size)return false;const now=performance.now(),d=Math.max(.1,(st.sw.travel||4)/19.05),touched=new Set();
  for(const [id,p] of P){const a=pressAmt(p,now),dy=a*d,end=!p.down&&now-p.tUp>480;
    p.L.forEach(o=>o.position.y=o.userData.y0-(end?0:dy));p.mv.forEach(o=>o.position.y=o.userData.y0-(end?0:dy));
    if(p.j!=null)K3.swInst.forEach(im=>{if(!im.userData.mv)return;const np=im.userData.np;for(let k=0;k<np;k++)swSet(im,p.j*np+k,0,1,1,end?0:dy);touched.add(im)});
    if(end)P.delete(id)}
  touched.forEach(im=>im.instanceMatrix.needsUpdate=true);if(!P.size&&K3.r)K3.r.shadowMap.needsUpdate=true;return true}
// foto del último fotograma 3D encima del lienzo, que se desvanece mientras aparece la escena nueva (adiós a los cambios bruscos)
function snap3D(dur){if(RM.matches||!K3.r||!K3.group)return;const src=K3.r.domElement;if(!src.width||!src.clientWidth)return;
  let ov=K3.ov;if(!ov){ov=document.createElement("canvas");ov.className="snap3d";$("#three").appendChild(ov);K3.ov=ov}
  if(ov._an)ov._an.cancel();if(ov.width!==src.width||ov.height!==src.height){ov.width=src.width;ov.height=src.height}
  const c=ov.getContext("2d");c.clearRect(0,0,ov.width,ov.height);c.drawImage(src,0,0);
  ov._an=ov.animate([{opacity:1},{opacity:0}],{duration:dur,easing:"cubic-bezier(.65,0,.35,1)",fill:"forwards"})}
// lo mismo en 2D: el dibujo anterior se funde con el nuevo y la altura cambia suave
function ghost2D(dur){const svg=$("#kb"),stg=$("#stage");if(RM.matches||svg.style.display==="none"||!svg.firstChild)return null;
  const r=svg.getBoundingClientRect(),q=stg.getBoundingClientRect();if(!r.width)return null;
  stg.querySelectorAll(".kbghost").forEach(g=>g.remove());
  const g=svg.cloneNode(true);g.removeAttribute("id");g.classList.add("kbghost");
  Object.assign(g.style,{left:(r.left-q.left)+"px",top:(r.top-q.top)+"px",width:r.width+"px",height:r.height+"px",maxHeight:"none",maxWidth:"none"});
  svg.after(g);g.animate([{opacity:1},{opacity:0}],{duration:dur,easing:"cubic-bezier(.65,0,.35,1)",fill:"forwards"}).onfinish=()=>g.remove();return q.height}
buildStaticUI();
wzInit();
tsInit();
mobInit();
accInit();
document.body.classList.add("boot");setTimeout(()=>document.body.classList.remove("boot"),1700);
{ // enganches de animación (sin tocar la lógica original)
  {const o=applyPack;applyPack=function(...a){fadeAnim();capsAnim();return o.apply(this,a)}}
  // tocar algo de keycaps (perfil, material, leyendas, acentos, idioma, kana…): animación de colocar keycaps
  $("aside").addEventListener("click",e=>{const t=e.target.closest("button,.theme,input[type=checkbox]");if(!t)return;
    if(t.closest(".cpro"))return;if(t.closest("#secCaps")||t.closest("#lang,#kana"))capsAnim()},true);
  $("aside").addEventListener("change",e=>{if(e.target.closest("#secCaps")&&e.target.matches("select,input[type=checkbox]"))capsAnim()},true);
  document.querySelector(".toolbar").addEventListener("click",e=>{const b=e.target.closest("#view button[data-v]");if(b&&b.dataset.v==="caps"&&st.view==="switches")capsAnim()},true);
  // clics en muestras, chips, selectores…: fundido suave
  $("aside").addEventListener("click",e=>{if(e.target.closest(".sw,.theme,.chips button,.seg button,.swi,.kitcols .sw"))fadeAnim()},true);
  $("aside").addEventListener("change",e=>{if(e.target.matches("select,input[type=checkbox]"))fadeAnim()},true);
  document.querySelector(".toolbar").addEventListener("click",e=>{if(e.target.closest("#view button,#bg"))fadeAnim()},true);
  {const W=o=>function(...a){kickAnim();return o.apply(this,a)};applyPreset=W(applyPreset);applyKit=W(applyKit);randomBuild=W(randomBuild);wzApply=W(wzApply)}
  const rk=renderKeyboard;renderKeyboard=function(...a){
    const now=performance.now(),sig=[st.size,st.std,st.floating,st.view].join("|"),big=now<KANIM.until||now<(KANIM.fade||0)||(KANIM.sig&&sig!==KANIM.sig);
    const h0=big?ghost2D(now<KANIM.until||sig!==KANIM.sig?460:300):null;
    const r=rk.apply(this,a);kbAnim();
    if(h0){const stg=$("#stage"),h1=stg.getBoundingClientRect().height;if(Math.abs(h1-h0)>4&&stg.animate){if(stg._an)stg._an.cancel();
      stg._an=stg.animate({height:[h0+"px",h1+"px"]},{duration:560,easing:"cubic-bezier(.16,1,.3,1)"});stg._an.onfinish=()=>{stg._an=null}}}
    return r};
  const rs=renderSpec;renderSpec=function(n){rs(n);if(RM.matches||performance.now()>=KANIM.until)return;const sp=$("#spec");
    const ease="cubic-bezier(.16,1,.3,1)",kf=[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}];
    const h=sp.querySelector("h3");if(h&&h.animate)h.animate(kf,{duration:700,easing:ease,fill:"backwards"});
    sp.querySelectorAll(".it").forEach((it,i)=>{if(it.animate)it.animate(kf,{duration:700,delay:i*35,easing:ease,fill:"backwards"})})};
  const b3=build3D;build3D=function(...a){
    const first=!K3.group,now=performance.now();if(!first)snap3D(now<KANIM.until?520:now<(KANIM.fade||0)?360:240);
    const pa=K3.asm;K3.asm=null;K3.drop=null; // si se reconstruye a mitad de montaje (p. ej. al cargar una fuente), el montaje sigue donde iba en vez de cortarse en seco
    {const sig3=[st.size,st.std,st.floating,st.kit].join("|");if(KANIM.sig3&&sig3!==KANIM.sig3)KANIM.m3="full";KANIM.sig3=sig3} // otro tamaño o kit: montaje completo
    if(pa&&!KANIM.m3)KANIM.m3=pa.mode;
    const r=b3.apply(this,a);assemble3D();if(pa&&K3.asm&&K3.asm.mode===pa.mode)K3.asm.s=pa.s;
    if(first&&!RM.matches&&K3.ok){ // entrada de cámara la primera vez: llega girando desde más lejos
      const p1=K3.cam.position.clone(),t1=K3.ctl.target.clone(),off=p1.clone().sub(t1);off.applyAxisAngle(new THREE.Vector3(0,1,0),-.55).multiplyScalar(1.35);off.y*=1.15;
      const p0=t1.clone().add(off);K3.cam.position.copy(p0);K3.anim={t:0,s:performance.now(),p0,p1,t0:t1.clone(),t1,dur:1700};K3.dirty=true}
    return r};
  const wr=wzRender;wzRender=function(...a){wr.apply(this,a);const B=$("#wzBody");B.classList.remove("wzin");requestAnimationFrame(()=>B.classList.add("wzin"))}; // sin forzar un reflow
  KANIM.until=performance.now()+400}
const fromLink=loadFromHash();
render();
const toTest=testerInURL();
if(toTest)tsOpen(true);
else if(!fromLink&&!store.get("keeblab-wz-seen",0))wzOpen(); // primera visita: asistente
window.addEventListener("hashchange",()=>{if(loadFromHash())render()});
