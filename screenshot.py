import asyncio
from playwright.async_api import async_playwright
import os

projects = [
    {"name": "agency", "url": "https://agency-psi-indol.vercel.app"},
    {"name": "cityguide", "url": "https://cityguide-88ej.vercel.app"},
    {"name": "autodiller", "url": "https://autodiller.vercel.app"},
    {"name": "portfolio", "url": "https://portfolio-chi-two-95.vercel.app"}
]

output_dir = "public/projects"
os.makedirs(output_dir, exist_ok=True)

async def capture_screenshots():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        # 16:9 ratio, typically used in modern web portfolio
        context = await browser.new_context(viewport={'width': 1920, 'height': 1080})
        
        for project in projects:
            page = await context.new_page()
            print(f"Navigating to {project['url']}...")
            try:
                await page.goto(project['url'], wait_until='networkidle', timeout=30000)
                # Wait an extra second for any initial animations to finish
                await page.wait_for_timeout(2000)
                
                screenshot_path = os.path.join(output_dir, f"{project['name']}.jpg")
                await page.screenshot(path=screenshot_path, type="jpeg", quality=85)
                print(f"Saved {screenshot_path}")
            except Exception as e:
                print(f"Failed to capture {project['name']}: {e}")
            finally:
                await page.close()
                
        await browser.close()

if __name__ == "__main__":
    asyncio.run(capture_screenshots())
