const https = require('https');
const fs = require('fs');
const path = require('path');

const API_KEY = '00d76d0a98041a0879a480ae380ad06a';
const API_BASE = 'https://api.kie.ai';
const MODEL = 'google/nano-banana';
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'assets', 'images');

const IMAGES = [
  {
    name: 'explore-hero',
    prompt: 'Modern flat illustration of science education concept, floating atoms, mathematical formulas, beakers, planet, telescope on soft pink and white gradient background, pastel colors, clean minimal aesthetic, no text, digital art',
  },
  {
    name: 'math-subject',
    prompt: 'Modern flat illustration of mathematics concept, geometric shapes, pi symbol, calculator, equations, coordinate grid, rose pink color tones on light white background, pastel minimal style, no text, digital art',
  },
  {
    name: 'physics-subject',
    prompt: 'Modern flat illustration of physics concept, rocket, planet, magnet, light prism, pendulum, violet purple color tones on light white background, pastel minimal style, no text, digital art',
  },
  {
    name: 'chemistry-subject',
    prompt: 'Modern flat illustration of chemistry concept, test tubes, molecules, periodic table elements, beakers with colorful liquids, teal mint green color tones on light white background, pastel minimal style, no text, digital art',
  },
  {
    name: 'quiz-trophy',
    prompt: 'Modern flat illustration of a golden trophy cup with confetti and stars, celebration concept, soft pastel rose pink and gold colors on white background, minimal clean style, no text, digital art',
  },
  {
    name: 'quiz-brain',
    prompt: 'Modern flat illustration of a cute brain with a lightbulb above it, science symbols floating around like atoms and formulas, soft pastel pink and purple colors on white background, minimal style, no text, digital art',
  },
  {
    name: 'lesson-complete',
    prompt: 'Modern flat illustration of a checkmark inside a circle with confetti and sparkles, achievement celebration, soft rose pink and gold pastel colors on white background, minimal clean style, no text, digital art',
  },
  {
    name: 'app-icon',
    prompt: 'App icon design, atom symbol with three orbital paths in rose pink, violet purple and teal green colors, on clean white light pink gradient background, modern minimal flat design, centered, symmetrical, no text, digital art',
    size: '1:1',
  },
  {
    name: 'streak-fire',
    prompt: 'Modern flat illustration of a stylized flame in rose coral gradient colors, warm and energetic, on clean white background, minimal pastel style, no text, digital art',
  },
  {
    name: 'empty-state',
    prompt: 'Modern flat illustration of an open book with floating question marks and magnifying glass, curious exploration concept, soft pastel pink and blue colors on white background, minimal clean style, no text, digital art',
  },
  {
    name: 'achievement-unlocked',
    prompt: 'Modern flat illustration of a star medal badge with soft glow effect, rose gold and pink tones, achievement reward concept, on white background, minimal clean pastel style, no text, digital art',
  },
  {
    name: 'lightning-round',
    prompt: 'Modern flat illustration of a lightning bolt with a circular timer clock, speed and energy concept, violet purple and amber yellow colors on white background, minimal pastel style, no text, digital art',
  },
];

function makeRequest(url, options, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, res => {
      let data = '';
      res.on('data', chunk => (data += chunk));
      res.on('end', () => {
        try {
          resolve({status: res.statusCode, data: JSON.parse(data)});
        } catch (e) {
          resolve({status: res.statusCode, data});
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function createTask(prompt, imageSize = '1:1') {
  const url = new URL('/api/v1/jobs/createTask', API_BASE);
  const res = await makeRequest(
    url,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    },
    {
      model: MODEL,
      input: {
        prompt,
        output_format: 'png',
        image_size: imageSize,
      },
    },
  );

  if (res.status !== 200 || res.data.code !== 200) {
    throw new Error(`Create task failed: ${JSON.stringify(res.data)}`);
  }

  return res.data.data.taskId;
}

async function pollTask(taskId, maxAttempts = 60) {
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise(r => setTimeout(r, 5000));

    const url = new URL(
      `/api/v1/jobs/recordInfo?taskId=${taskId}`,
      API_BASE,
    );
    const res = await makeRequest(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    });

    if (res.data?.data?.state === 'success') {
      const resultJson = JSON.parse(res.data.data.resultJson);
      return resultJson.resultUrls?.[0] || resultJson.resultUrl;
    }

    if (res.data?.data?.state === 'fail') {
      throw new Error(
        `Task failed: ${res.data.data.failMsg || 'Unknown error'}`,
      );
    }

    console.log(
      `  [${i + 1}/${maxAttempts}] State: ${res.data?.data?.state || 'unknown'}...`,
    );
  }

  throw new Error('Polling timeout');
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, response => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        fs.unlinkSync(dest);
        downloadFile(response.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', err => {
      fs.unlinkSync(dest);
      reject(err);
    });
  });
}

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, {recursive: true});
  }

  const startIndex = parseInt(process.argv[2] || '0', 10);
  const imagesToProcess = IMAGES.slice(startIndex);

  console.log(`\nGenerating ${imagesToProcess.length} images...\n`);

  for (let i = 0; i < imagesToProcess.length; i++) {
    const img = imagesToProcess[i];
    const outputPath = path.join(OUTPUT_DIR, `${img.name}.png`);

    if (fs.existsSync(outputPath)) {
      console.log(`[${i + 1}/${imagesToProcess.length}] ${img.name} - already exists, skipping`);
      continue;
    }

    console.log(
      `[${i + 1}/${imagesToProcess.length}] ${img.name} - creating task...`,
    );

    try {
      const taskId = await createTask(img.prompt, img.size || '1:1');
      console.log(`  Task ID: ${taskId}`);

      const imageUrl = await pollTask(taskId);
      console.log(`  Downloading...`);

      await downloadFile(imageUrl, outputPath);
      console.log(`  Saved to ${outputPath}`);
    } catch (err) {
      console.error(`  ERROR: ${err.message}`);
    }
  }

  console.log('\nDone!');
}

main();
