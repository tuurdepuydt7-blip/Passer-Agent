(function(d, script) {
    function supportsHistoryApi() {
      return !!(window.history && history.pushState);
    }
    if(!supportsHistoryApi()){
      script = d.createElement('script');
      script.type = 'text/javascript';
      script.src = 'https://assets.quillbot.com/js/history.js';
      script.onload = function() {
        console.log('History.js loaded');                     
      };
      d.getElementsByTagName('head')[0].appendChild(script);
    } else {
      console.log('History API already supported');                     
    }
  }(document));