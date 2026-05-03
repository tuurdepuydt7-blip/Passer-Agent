System.import('@quillbot/root-client').catch((e)=>{
              console.log(e)
              console.error("Import of preload @quillbot/root-client failed");
            })
            if (window.location.hostname ==='localhost') System.import('@quillbot/devtool')