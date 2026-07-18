export async function sendHttpRequest(url, method = "GET", body = null) {
  let response = await fetch(url, {
    method: method,
    body: body,
    headers: {
      "Content-Type": "application/json",
    },
  });

  try {
    let jsonData = await response.json();

    return {
      data: jsonData,
      status: response.status,
      responseHeader: response.headers,
    };
  } catch (error) {
    console.log(error);

    return {
      data: null,
      status: response.status,
      responseHeader: response.headers,
    };
  }
}
