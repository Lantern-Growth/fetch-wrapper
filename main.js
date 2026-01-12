window.fetchData = (endpoint, options, successCallback, errorCallback) => {
  fetch(endpoint, options)
    .then((response) => response.json())
    .then(successCallback)
    .catch(errorCallback);
};
