function reverseString(str) {
  let reversed = '';            // খালি স্ট্রিং বানানো
  for (let i = str.length - 1; i >= 0; i--) {  // শেষ থেকে শুরু
    reversed += str[i];         // প্রতিটি অক্ষর যোগ করা
  }
  return reversed;
}

// Test
console.log(reverseString("hello")); // Output: "olleh"
