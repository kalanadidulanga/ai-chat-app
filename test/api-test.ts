import { OpenRouterAPI } from "../src/services/openRouterAPI";

// Test script for Kimi API connection
const testKimiConnection = async () => {
  const apiKey =
    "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";
  const api = new OpenRouterAPI(apiKey);

  try {
    console.log("Testing Kimi K2 Free Model connection...");

    // Test non-streaming first
    console.log("Testing non-streaming chat completion...");
    const response = await api.getChatCompletion([
      {
        role: "user",
        content:
          'Hello, please respond with "Kimi is working!" to confirm the connection.',
      },
    ]);

    console.log("✅ Non-streaming response:", response);

    // Test streaming
    console.log("\nTesting streaming chat completion...");
    let streamedContent = "";

    for await (const chunk of api.streamChatCompletion([
      {
        role: "user",
        content: "Please count from 1 to 5 slowly.",
      },
    ])) {
      streamedContent += chunk;
      process.stdout.write(chunk); // Real-time output
    }

    console.log("\n✅ Streaming completed. Full content:", streamedContent);
    console.log(
      "\n🎉 All tests passed! Kimi K2 Free model is working correctly."
    );
  } catch (error) {
    console.error("❌ Test failed:", error);
  }
};

// Run the test if this file is executed directly
if (require.main === module) {
  testKimiConnection();
}

export { testKimiConnection };
