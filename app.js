var app = angular.module("recipeApp", []);

app.controller("recipeCtrl", function($scope, $http){

$http.get(
"https://dummyjson.com/recipes"
)

.then(function(response){

$scope.recipes =
response.data.recipes;

});

});