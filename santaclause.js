function showMenubar() {
  const showMenubar=document.querySelector('.wrap-nav2')
  showMenubar.style.display='block'
  const hideMenubtn=document.querySelector('.menu-btn')
  hideMenubtn.style.visibility='hidden'
}

function closeMenubar() {
  const closeMenubar=document.querySelector('.wrap-nav2')
  closeMenubar.style.display='none'
  const showMenubtn=document.querySelector('.menu-btn')
  showMenubtn.style.visibility='visible'
}
function closeMenupanel() {
  const closeMenupanel=document.querySelector('.wrap-nav2')
  closeMenupanel.style.display='none'
  const showMenubtn=document.querySelector('.menu-btn')
  showMenubtn.style.visibility='visible'
}