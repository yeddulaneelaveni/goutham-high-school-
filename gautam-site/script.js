function sendEnquiry(e){
  e.preventDefault();
  var f=e.target;
  var body="Admission Enquiry 2027-2028%0D%0A%0D%0AParent: "+encodeURIComponent(f.name.value)+
    "%0D%0AMobile: "+encodeURIComponent(f.phone.value)+
    "%0D%0AStudent: "+encodeURIComponent(f.child.value)+
    "%0D%0AClass: "+encodeURIComponent(f.cls.value);
  window.location.href="mailto:info@gautamhighschool.in?subject=Admission%20Enquiry%202027-2028&body="+body;
  return false;
}
document.querySelectorAll('nav a').forEach(function(a){
  a.addEventListener('click',function(){
    document.body.classList.remove('open');
    var dropdown=a.closest('.nav-dropdown');
    if(dropdown)dropdown.open=false;
  });
});
