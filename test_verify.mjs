import { verifyPassword } from "better-auth/crypto";

const hash =
  "ed270e0f8c5c0825cd04f99986556208:cc95002017819d6b247d63f2dbb7f93388706d810652bece7eb1935877b56dbb653ab10e51505407c2e3c8694df0e6b30f69ee68a6195b6d3b57d9cb322e8d7e";
console.log("Hash:", hash);
console.log("Split:", hash.split(":"));

try {
  const result = await verifyPassword({ hash, password: "testpassword123" });
  console.log("Result:", result);
} catch (e) {
  console.error("Error:", e);
}
