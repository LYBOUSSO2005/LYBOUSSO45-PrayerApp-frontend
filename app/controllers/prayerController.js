angular.module('PrayerApp')
  .controller('PrayerController', ['$scope', 'PrayerService', function($scope, PrayerService) {
    $scope.city = 'Dakar';
    $scope.prayers = {};

    $scope.loadPrayers = function() {
      PrayerService.getPrayerTimes($scope.city)
        .then(function(response) {
          $scope.prayers = response.data;
        })
        .catch(function(error) {
          console.error('Erreur :', error);
        });
    };

    $scope.loadPrayers();
  }]);
