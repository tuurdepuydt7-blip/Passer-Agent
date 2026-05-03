window.addEventListener('load', function() {(function(w,d,s) {
              var j = d.createElement(s);
              j.src = 'https://libs.quillbot.com/vendor/sentry@9.10.1/bundle.tracing.min.js';
              j.integrity = 'sha384-JMBa2dSUFXDZ4Z6mvNuyQ7Ew6BjsdclydsUnfnBT8BqG7wSXC5QtMUZEBOKDfTUu'              
              j.defer = true;
              j.crossOrigin = 'anonymous';
              j.onload = function() {
                  Sentry.init({
                      dsn: 'https://5743ef12f4887fc460c7968ebb2de54d@sentry-webapp.quillbot.com/2',
                      release: 'v41.51.0',
                      environment: 'prod',
                      enableTracing: true,
                      integrations: [
                        Sentry.browserTracingIntegration(),
                      ],                     
                      sampleRate: 1,
                      tracesSampleRate: 0.01,
                      tracePropagationTargets: ['localhost', /^https:\/\/quillbot\.(com|dev)/],
                    });
              }
              f=d.getElementsByTagName(s)[0];
              f.parentNode.insertBefore(j,f)
              
          })(window,document,'script')});
          