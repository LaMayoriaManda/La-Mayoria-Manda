// English mode: money with commas, pawn label YOU, trophy $1,000,000
window.LANG = 'en';
window.TR = { 'TÚ': 'YOU' };
window.TR_NUM = s => s.replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1,');
