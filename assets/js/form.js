jQuery(document).ready(function($) {
  "use strict";

  //Contact
  $('form.Form').submit(function() {
	  if (($(this).serialize()).includes("&tel=") == true) {
		if($('#cvenviar').css('display') == 'none'){
			return false;
		} else {
			$("#cvloadmessage").addClass("show");
			$("#cvenviar").removeClass("show");
			$("#cvsendmessage").removeClass("show");
			$("#cverrormessage").removeClass("show");
		}
	  } else {
		if($('#enviar').css('display') == 'none'){
			return false;
		} else {
			$("#loadmessage").addClass("show");
			$("#enviar").removeClass("show");
			$("#sendmessage").removeClass("show");
			$("#errormessage").removeClass("show");
		}
	  }
    var f = $(this).find('.form-group'),
      ferror = false,
      emailExp = /^[^\s()<>@,;:\/]+@\w[\w\.-]+\.[a-z]{2,}$/i;

    f.children('input').each(function() { // run all inputs

      var i = $(this); // current input
      var rule = i.attr('data-rule');

      if (rule !== undefined) {
        var ierror = false; // error flag for current input
        var pos = rule.indexOf(':', 0);
        if (pos >= 0) {
          var exp = rule.substr(pos + 1, rule.length);
          rule = rule.substr(0, pos);
        } else {
          rule = rule.substr(pos + 1, rule.length);
        }

        switch (rule) {
          case 'required':
            if (i.val() === '') {
              ferror = ierror = true;
            }
            break;

          case 'minlen':
            if (i.val().length < parseInt(exp)) {
              ferror = ierror = true;
            }
            break;

          case 'email':
            if (!emailExp.test(i.val())) {
              ferror = ierror = true;
            }
            break;

          case 'checked':
            if (! i.is(':checked')) {
              ferror = ierror = true;
            }
            break;

          case 'regexp':
            exp = new RegExp(exp);
            if (!exp.test(i.val())) {
              ferror = ierror = true;
            }
            break;
        }
        i.next('.validation').html((ierror ? (i.attr('data-msg') !== undefined ? i.attr('data-msg') : 'wrong Input') : '')).show('blind');
        i.next('.jfilestyle').next('.validation').html((ierror ? (i.attr('data-msg') !== undefined ? i.attr('data-msg') : 'wrong Input') : '')).show('blind');                              
      }
    });
    f.children('textarea').each(function() { // run all inputs

      var i = $(this); // current input
      var rule = i.attr('data-rule');

      if (rule !== undefined) {
        var ierror = false; // error flag for current input
        var pos = rule.indexOf(':', 0);
        if (pos >= 0) {
          var exp = rule.substr(pos + 1, rule.length);
          rule = rule.substr(0, pos);
        } else {
          rule = rule.substr(pos + 1, rule.length);
        }

        switch (rule) {
          case 'required':
            if (i.val() === '') {
              ferror = ierror = true;
            }
            break;

          case 'minlen':
            if (i.val().length < parseInt(exp)) {
              ferror = ierror = true;
            }
            break;
        }
        i.next('.validation').html((ierror ? (i.attr('data-msg') != undefined ? i.attr('data-msg') : 'wrong Input') : '')).show('blind');
      }
    });
	
    if (ferror) {
		if (($(this).serialize()).includes("&tel=") == true) {
		$("#cvloadmessage").removeClass("show");
		$("#cvenviar").addClass("show");
	  } else {
		$("#loadmessage").removeClass("show");
		$("#enviar").addClass("show");
	  }
		return false;
	}
    else var str = $(this).serialize();
    var action = $(this).attr('action');
	sendmsg(new FormData(this));
    return false;
  });

});


function sendmsg(dados) {
  	setTimeout(function() {
    $.ajax({
      type: "POST",
      url: 'https://www.goftig.net/mail/conectividade.php',
      data: dados,
      cache: false,
      contentType: false,
      processData: false,
      async: false,
      responseType:'application/json',
      success: function(data) {                                 
        if (data == 'encv:OK') {
			$("#cvloadmessage").removeClass("show");
			$("#cvenviar").addClass("show");
			$("#cvsendmessage").addClass("show");
			$('#cvcontatoform').find("input, textarea").val("");                                    
       	} else if (data.includes("encv:") == true) {
			$("#cvloadmessage").removeClass("show");
			$("#cvenviar").addClass("show");
            $('#cverrormessage').html(data.replace("encv:", ""));
            $("#cverrormessage").addClass("show");                        
        } else if (data == 'OK') {
			$("#loadmessage").removeClass("show");
			$("#enviar").addClass("show");
			$("#sendmessage").addClass("show");
			$('#contatoform').find("input, textarea").val("");
        } else {
			$("#loadmessage").removeClass("show");
			$("#enviar").addClass("show");
            $('#errormessage').html(data);
            $("#errormessage").addClass("show");
        }
      }
    });
  }, 1000);
}