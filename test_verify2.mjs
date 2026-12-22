import { hashPassword, verifyPassword } from "better-auth/crypto";

async function test() {
  const storedHash =
    "804682681c84fce4309605864242f421:ddde96ea77f7c619d37198cacf04a45e15e2df3875a5f0d40bc01b7c5462c785c45a318cc6da1e16fff2ac486a3caf53160cf3fdd59862a7db7e07072e0705b5";
  const password = "Admin123!";

  console.log("Testing with stored hash...");
  try {
    const result = await verifyPassword({ hash: storedHash, password });
    console.log("Verify result:", result);
  } catch (e) {
    console.error("Error:", e.message);
  }

  console.log("\nTesting with newly generated hash...");
  const newHash = await hashPassword(password);
  console.log("New hash:", newHash);
  try {
    const result = await verifyPassword({ hash: newHash, password });
    console.log("Verify result:", result);
  } catch (e) {
    console.error("Error:", e.message);
  }
}

test().catch(console.error);
