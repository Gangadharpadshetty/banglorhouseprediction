function getBathValue() {
       var uiBathrooms = document.getElementsByName("uiBathrooms");
       for (var i = 0; i < uiBathrooms.length; i++) {
         if (uiBathrooms[i].checked) {
             return parseInt(uiBathrooms[i].value);
         }
       }
       return -1; // Invalid Value
     }
     
     function getBHKValue() {
       var uiBHK = document.getElementsByName("uiBHK");
       for (var i = 0; i < uiBHK.length; i++) {
         if (uiBHK[i].checked) {
             return parseInt(uiBHK[i].value);
         }
       }
       return -1; // Invalid Value
     }
     
     function onClickedEstimatePrice() {
       console.log("Estimate price button clicked");
       var sqft = document.getElementById("uiSqft");
       var bhk = getBHKValue();
       var bathrooms = getBathValue();
       var location = document.getElementById("uiLocations");
       var estPrice = document.getElementById("uiEstimatedPrice");
     
       var sqftVal = parseFloat(sqft.value);
       if (isNaN(sqftVal) || sqftVal <= 0) {
         estPrice.innerHTML = "<h2>Please enter a valid area in sqft.</h2>";
         return;
       }
       if (bhk <= 0 || bathrooms <= 0) {
         estPrice.innerHTML = "<h2>Please select BHK and Bathrooms.</h2>";
         return;
       }
       if (!location.value) {
         estPrice.innerHTML = "<h2>Please select a location.</h2>";
         return;
       }
     
       var url = "http://127.0.0.1:5000/predict_home_price"; //Use this if you are NOT using nginx which is first 7 tutorials
       // var url = "/api/predict_home_price"; // Use this if  you are using nginx. i.e tutorial 8 and onwards
     
       estPrice.innerHTML = "<h2>Calculating...</h2>";
       $.post(url, {
           total_sqft: sqftVal,
           bhk: bhk,
           bath: bathrooms,
           location: location.value
       },function(data, status) {
           console.log(data.estimated_price);
           estPrice.innerHTML = "<h2>" + data.estimated_price.toString() + " Lakh</h2>";
           console.log(status);
       }).fail(function() {
           estPrice.innerHTML = "<h2>Failed to get estimate. Ensure backend is running.</h2>";
       });
     }
     
     function onPageLoad() {
       console.log( "document loaded" );
       var url = "http://127.0.0.1:5000/get_location_names"; // Use this if you are NOT using nginx which is first 7 tutorials
       // var url = "/api/get_location_names"; // Use this if  you are using nginx. i.e tutorial 8 and onwards
       $.get(url,function(data, status) {
           console.log("got response for get_location_names request");
           if(data) {
               var locations = data.locations || [];
               locations.sort();
               var uiLocations = document.getElementById("uiLocations");
               $('#uiLocations').empty();
               $('#uiLocations').append(new Option('Choose a Location', '', true, true));
               $('#uiLocations option:first').prop('disabled', true);
               for (var i = 0; i < locations.length; i++) {
                   var opt = new Option(locations[i], locations[i]);
                   $('#uiLocations').append(opt);
               }
           }
       }).fail(function() {
           console.log('Failed to load locations');
       });
     }
     
     if (typeof window !== 'undefined') {
       window.onload = onPageLoad;
     }