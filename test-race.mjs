

async function run() {
  console.log("Testing register endpoint concurrently...");

  const payload1 = {
    type: "individual",
    delegate_name: "Rishi",
    email: "rishi@example.com",
    phone: "1234567890",
    pref1: { committee: "UNSC", country: "USA" }
  };
  
  const payload2 = {
    type: "individual",
    delegate_name: "John",
    email: "john@example.com",
    phone: "0987654321",
    pref1: { committee: "UNSC", country: "USA" }
  };

  const req1 = fetch("http://localhost:3002/api/register", {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload1)
  });

  const req2 = fetch("http://localhost:3002/api/register", {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload2)
  });

  const [res1, res2] = await Promise.all([req1, req2]);
  
  console.log("Res1 status:", res1.status);
  console.log("Res1 body:", await res1.text());
  
  console.log("Res2 status:", res2.status);
  console.log("Res2 body:", await res2.text());
}

run();
