angular.module('PrayerApp')
  .service('PrayerService', ['$http', function($http) {
    this.getPrayerTimes = function(city) {
      const token = localStorage.getItem('token'); // récupère le token stocké après login
      return $http.get('http://localhost:5000/api/prayers/' + city, {
        headers: {
          Authorization: 'Bearer ' + token
        }
      });
    };
  }]);

