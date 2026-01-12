window.fetchData = (endpoint, options, successCallback, errorCallback) => {
  fetch(endpoint, options)
    .then((response) => response.json())
    .then(successCallback)
    .catch(errorCallback);
};

function sendData(data, endpoint) {
  if (document.location.href.search('appspot.com') == -1) {
    var xhr = new XMLHttpRequest();
    var stringifiedData = JSON.stringify(data);

    xhr.open('POST', endpoint);
    xhr.send(stringifiedData);
    xhr.onload = () => {
      if (xhr.status.toString()[0] !== '2') {
        console.error(xhr.status + '> ' + xhr.statusText);
      }
    };
  }
}
