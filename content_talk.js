/* ===== مدرب المحادثة الإنجليزي ===== */
const TALK_TOPICS = [
  { id: 'intro', t: 'عرّفني بنفسك', ic: '🙋', opener: "Hi Ahmed! Let's start easy. Tell me about yourself in three sentences.", hint: 'اسمك، بتدرس إيه، وبتعمل إيه في وقتك.' },
  { id: 'day', t: 'يومك', ic: '🌅', opener: 'How was your day today? What did you do?', hint: 'استخدم الماضي: I woke up, I studied, I met...' },
  { id: 'food', t: 'المطعم', ic: '🍽', opener: "Let's pretend we are at a restaurant. I am the waiter. What would you like to order?", hint: 'I would like... / Can I have...' },
  { id: 'travel', t: 'السفر', ic: '✈️', opener: 'Where would you like to travel next, and why?', hint: 'I would like to go to... because...' },
  { id: 'work', t: 'الشغل', ic: '💼', opener: 'Imagine you are in a job interview. Tell me about your skills.', hint: 'I am good at... / I have experience in...' },
  { id: 'opinion', t: 'رأيك', ic: '💭', opener: 'Do you think learning online is better than learning in a classroom? Why?', hint: 'I think... because... / In my opinion...' },
  { id: 'free', t: 'كلام حر', ic: '💬', opener: 'Talk to me about anything you like. I will correct you and keep the conversation going.', hint: 'اكتب أي حاجة، وأنا هصحح وأكمل معاك.' }
];

const TALK_RULES = [
  { k: ['my name', 'i am ahmed', "i'm ahmed", 'call me'], r: "Nice to meet you, Ahmed! That was clear. Now tell me: what do you study?", h: 'قوللي بتدرس إيه.' },
  { k: ['study', 'student', 'university', 'college', 'information systems', 'bis'], r: "Business Information Systems sounds useful. What is your favourite subject so far?", h: 'قول المادة اللي بتحبها وليه.' },
  { k: ['work', 'job', 'company', 'office', 'freelance'], r: "That sounds interesting. What exactly do you do there?", h: 'اشرح شغلك في جملة.' },
  { k: ['like', 'love', 'enjoy', 'hobby', 'football', 'game', 'music', 'read'], r: "That is a great hobby. How often do you do it?", h: 'قول كل قد إيه بتعمله.' },
  { k: ['eat', 'food', 'restaurant', 'order', 'pizza', 'chicken', 'coffee'], r: "Sounds delicious! Would you like anything to drink with that?", h: 'كمّل الطلب: I would like...' },
  { k: ['travel', 'trip', 'flight', 'visit', 'country', 'cairo', 'giza'], r: "Travelling is a great way to learn. Have you been there before?", h: 'استخدم Present Perfect: I have been to...' },
  { k: ['tired', 'hard', 'difficult', 'busy', 'stress'], r: "I understand, that sounds like a long day. What helps you relax?", h: 'قول إيه اللي بيريّحك.' },
  { k: ['happy', 'good', 'great', 'fine', 'amazing'], r: "I am glad to hear that! What made it good?", h: 'اشرح السبب بـ because.' },
  { k: ['because', 'so', 'therefore'], r: "Good, you used a linking word. Can you give me one example?", h: 'ادّي مثال: For example...' },
  { k: ['yes', 'no', 'maybe'], r: "Good. Try to answer with a full sentence next time. Could you tell me more?", h: 'جاوب بجملة كاملة بدل yes/no.' },
  { k: ['thank', 'thanks'], r: "You are welcome! Now, what would you like to talk about next?", h: 'اختار موضوع تاني.' },
  { k: ['bye', 'goodbye', 'see you'], r: "Goodbye Ahmed! You did well today. Practise speaking out loud every day.", h: 'خلصنا. كرر الكلام بصوت عالي.' }
];

function talkReply(text, topicId) {
  const raw = (text || '').trim();
  const low = raw.toLowerCase();
  const fix = fixEnglish(raw);
  const rule = TALK_RULES.find(r => r.k.some(k => low.includes(k)));
  let reply, hint;
  if (rule) { reply = rule.r; hint = rule.h; }
  else if (raw.split(/\s+/).length < 3) {
    reply = "Try to say a little more. Can you make it a full sentence?";
    hint = 'حاول تعمل جملة كاملة: فاعل + فعل + مفعول.';
  } else {
    reply = "Good effort! Tell me more about that, and why it matters to you.";
    hint = 'كمّل: because... / for example...';
  }
  return { corrected: fix.fixed, notes: fix.notes, reply, hint };
}
