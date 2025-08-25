document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const filterSelect = document.getElementById('filterSelect');
    const destinations = document.querySelectorAll('.destination');
  
    function filterDestinations() {
      const searchText = searchInput.value.toLowerCase();
      const filterType = filterSelect.value;
  
      destinations.forEach(dest => {
        const name = dest.querySelector('h2').innerText.toLowerCase();
        const type = dest.getAttribute('data-type');
  
        if (name.includes(searchText) && (filterType === "" || type === filterType)) {
          dest.style.display = "flex";
        } else {
          dest.style.display = "none";
        }
      });
    }
  
    searchInput.addEventListener('input', filterDestinations);
    filterSelect.addEventListener('change', filterDestinations);
});

function toggleTheme() {
  document.body.classList.toggle("light");
}