-- Sample product data, generated from src/data/products.ts. Safe to re-run (upserts by slug).

INSERT INTO products (slug, name, category, description, purpose, status, image_url, hosted_separately, sort_order)
VALUES ('knovia-edu', 'Knovia Edu', 'Education technology', 'A proposed digital space for bringing education workflows and academic information together.', 'Explore a more connected way to manage education-related information and everyday academic workflows.', 'Concept', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85', 0, 1)
ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), description=VALUES(description), purpose=VALUES(purpose), status=VALUES(status), image_url=VALUES(image_url), hosted_separately=VALUES(hosted_separately), sort_order=VALUES(sort_order);
DELETE FROM product_features WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-edu') AS p);
DELETE FROM product_stack WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-edu') AS p);
INSERT INTO product_features (product_id, position, label) SELECT id, 1, 'Academic information workspace' FROM products WHERE slug = 'knovia-edu';
INSERT INTO product_features (product_id, position, label) SELECT id, 2, 'Student and course data views' FROM products WHERE slug = 'knovia-edu';
INSERT INTO product_features (product_id, position, label) SELECT id, 3, 'Progress and reporting concepts' FROM products WHERE slug = 'knovia-edu';
INSERT INTO product_stack (product_id, position, label) SELECT id, 1, 'React' FROM products WHERE slug = 'knovia-edu';
INSERT INTO product_stack (product_id, position, label) SELECT id, 2, 'TypeScript' FROM products WHERE slug = 'knovia-edu';
INSERT INTO product_stack (product_id, position, label) SELECT id, 3, 'FastAPI (planned)' FROM products WHERE slug = 'knovia-edu';
INSERT INTO product_stack (product_id, position, label) SELECT id, 4, 'MySQL (planned)' FROM products WHERE slug = 'knovia-edu';

INSERT INTO products (slug, name, category, description, purpose, status, image_url, hosted_separately, sort_order)
VALUES ('knovia-analytics', 'Knovia Sales Analysis', 'Data analytics', 'A sales analytics showcase concept focused on turning business data into clearer decisions.', 'Present sales information through structured reporting, visual summaries and actionable insights.', 'Concept', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85', 0, 2)
ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), description=VALUES(description), purpose=VALUES(purpose), status=VALUES(status), image_url=VALUES(image_url), hosted_separately=VALUES(hosted_separately), sort_order=VALUES(sort_order);
DELETE FROM product_features WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-analytics') AS p);
DELETE FROM product_stack WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-analytics') AS p);
INSERT INTO product_features (product_id, position, label) SELECT id, 1, 'Sales performance overview' FROM products WHERE slug = 'knovia-analytics';
INSERT INTO product_features (product_id, position, label) SELECT id, 2, 'Trend and category analysis' FROM products WHERE slug = 'knovia-analytics';
INSERT INTO product_features (product_id, position, label) SELECT id, 3, 'Interactive reporting concepts' FROM products WHERE slug = 'knovia-analytics';
INSERT INTO product_stack (product_id, position, label) SELECT id, 1, 'Python' FROM products WHERE slug = 'knovia-analytics';
INSERT INTO product_stack (product_id, position, label) SELECT id, 2, 'Pandas' FROM products WHERE slug = 'knovia-analytics';
INSERT INTO product_stack (product_id, position, label) SELECT id, 3, 'Data visualization' FROM products WHERE slug = 'knovia-analytics';

INSERT INTO products (slug, name, category, description, purpose, status, image_url, hosted_separately, sort_order)
VALUES ('knovia-ai', 'Knovia AI', 'Artificial intelligence', 'A home for future AI-powered applications, experiments and productivity tools.', 'Showcase practical experiments that apply emerging AI capabilities to useful digital experiences.', 'Concept', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85', 0, 3)
ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), description=VALUES(description), purpose=VALUES(purpose), status=VALUES(status), image_url=VALUES(image_url), hosted_separately=VALUES(hosted_separately), sort_order=VALUES(sort_order);
DELETE FROM product_features WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-ai') AS p);
DELETE FROM product_stack WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-ai') AS p);
INSERT INTO product_features (product_id, position, label) SELECT id, 1, 'AI application showcase' FROM products WHERE slug = 'knovia-ai';
INSERT INTO product_features (product_id, position, label) SELECT id, 2, 'Automation concepts' FROM products WHERE slug = 'knovia-ai';
INSERT INTO product_features (product_id, position, label) SELECT id, 3, 'Research and experiment notes' FROM products WHERE slug = 'knovia-ai';
INSERT INTO product_stack (product_id, position, label) SELECT id, 1, 'Python' FROM products WHERE slug = 'knovia-ai';
INSERT INTO product_stack (product_id, position, label) SELECT id, 2, 'FastAPI (planned)' FROM products WHERE slug = 'knovia-ai';
INSERT INTO product_stack (product_id, position, label) SELECT id, 3, 'AI APIs (to be selected)' FROM products WHERE slug = 'knovia-ai';

INSERT INTO products (slug, name, category, description, purpose, status, image_url, hosted_separately, sort_order)
VALUES ('knovia-flow', 'Knovia Flow', 'Workflow automation', 'A proposed workspace for organising repeatable business processes and connected team workflows.', 'Explore how clear digital workflows can reduce manual steps and make everyday processes easier to follow.', 'Concept', 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85', 0, 4)
ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), description=VALUES(description), purpose=VALUES(purpose), status=VALUES(status), image_url=VALUES(image_url), hosted_separately=VALUES(hosted_separately), sort_order=VALUES(sort_order);
DELETE FROM product_features WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-flow') AS p);
DELETE FROM product_stack WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-flow') AS p);
INSERT INTO product_features (product_id, position, label) SELECT id, 1, 'Workflow planning and tracking' FROM products WHERE slug = 'knovia-flow';
INSERT INTO product_features (product_id, position, label) SELECT id, 2, 'Task and process automation concepts' FROM products WHERE slug = 'knovia-flow';
INSERT INTO product_features (product_id, position, label) SELECT id, 3, 'Team activity overview' FROM products WHERE slug = 'knovia-flow';
INSERT INTO product_stack (product_id, position, label) SELECT id, 1, 'React' FROM products WHERE slug = 'knovia-flow';
INSERT INTO product_stack (product_id, position, label) SELECT id, 2, 'TypeScript' FROM products WHERE slug = 'knovia-flow';
INSERT INTO product_stack (product_id, position, label) SELECT id, 3, 'FastAPI (planned)' FROM products WHERE slug = 'knovia-flow';
INSERT INTO product_stack (product_id, position, label) SELECT id, 4, 'MySQL (planned)' FROM products WHERE slug = 'knovia-flow';

INSERT INTO products (slug, name, category, description, purpose, status, image_url, hosted_separately, sort_order)
VALUES ('knovia-insight', 'Knovia Insight', 'Business intelligence', 'A proposed analytics workspace for turning operational data into understandable reports and dashboards.', 'Make key measures, trends and business information easier to explore and communicate.', 'Concept', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85', 0, 5)
ON DUPLICATE KEY UPDATE name=VALUES(name), category=VALUES(category), description=VALUES(description), purpose=VALUES(purpose), status=VALUES(status), image_url=VALUES(image_url), hosted_separately=VALUES(hosted_separately), sort_order=VALUES(sort_order);
DELETE FROM product_features WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-insight') AS p);
DELETE FROM product_stack WHERE product_id = (SELECT id FROM (SELECT id FROM products WHERE slug = 'knovia-insight') AS p);
INSERT INTO product_features (product_id, position, label) SELECT id, 1, 'Interactive dashboard concepts' FROM products WHERE slug = 'knovia-insight';
INSERT INTO product_features (product_id, position, label) SELECT id, 2, 'KPI and trend exploration' FROM products WHERE slug = 'knovia-insight';
INSERT INTO product_features (product_id, position, label) SELECT id, 3, 'Report-ready data visualisation' FROM products WHERE slug = 'knovia-insight';
INSERT INTO product_stack (product_id, position, label) SELECT id, 1, 'Python' FROM products WHERE slug = 'knovia-insight';
INSERT INTO product_stack (product_id, position, label) SELECT id, 2, 'Pandas' FROM products WHERE slug = 'knovia-insight';
INSERT INTO product_stack (product_id, position, label) SELECT id, 3, 'React' FROM products WHERE slug = 'knovia-insight';
INSERT INTO product_stack (product_id, position, label) SELECT id, 4, 'Data visualization' FROM products WHERE slug = 'knovia-insight';
