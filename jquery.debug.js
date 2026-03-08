jQuery.fn.msg= function() {
    return this.each(function(){
       alert('Tag Name:"' + $(this).prop("tagName") + '".');
    });
 };