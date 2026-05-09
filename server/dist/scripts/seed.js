import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';
dotenv.config();
const categories = [
    { name: 'Electronics', slug: 'electronics', image: '' },
    { name: 'Fashion', slug: 'fashion', image: '' },
    { name: 'Home & Living', slug: 'home-living', image: '' },
    { name: 'Sports', slug: 'sports', image: '' },
];
const products = [
    { name: 'Wireless Headphones', slug: 'wireless-headphones', description: 'Premium noise-cancelling wireless headphones with 30hr battery.', price: 149.99, compareAtPrice: 199.99, category: null, featured: true },
    { name: 'Smart Watch Pro', slug: 'smart-watch-pro', description: 'Track fitness, receive notifications, and stay connected.', price: 299.99, compareAtPrice: 349.99, category: null, featured: true },
    { name: 'Minimalist Backpack', slug: 'minimalist-backpack', description: 'Sleek laptop backpack with USB charging port.', price: 79.99, category: null, featured: true },
    { name: 'Desk Lamp LED', slug: 'desk-lamp-led', description: 'Adjustable LED desk lamp with touch dimmer.', price: 45.99, compareAtPrice: 59.99, category: null, featured: false },
    { name: 'Running Shoes', slug: 'running-shoes', description: 'Lightweight running shoes for daily training.', price: 119.99, category: null, featured: true },
    { name: 'Bluetooth Speaker', slug: 'bluetooth-speaker', description: 'Portable waterproof Bluetooth speaker with deep bass.', price: 69.99, category: null, featured: false },
    { name: 'Organic Cotton T-Shirt', slug: 'organic-cotton-tshirt', description: 'Soft organic cotton unisex t-shirt.', price: 29.99, category: null, featured: false },
    { name: 'Yoga Mat Premium', slug: 'yoga-mat-premium', description: 'Non-slip eco-friendly yoga mat with carrying strap.', price: 39.99, category: null, featured: true },
];
const contentPages = [
    {
        slug: 'about',
        title: 'About Us',
        metaDescription: 'Learn about our company and values.',
        body: '# About Us\n\nWe are an ecommerce company focused on quality, clarity, and reliability. Our goal is to offer a curated selection of products with transparent pricing and dependable delivery.\n\n## Our approach\n\nWe work with established suppliers and brands to ensure the products we offer meet consistent standards. Every item is chosen with long-term value in mind—we avoid short-term trends in favour of what works.\n\n## What you can expect\n\n- Clear product information and honest descriptions\n- Straightforward checkout and secure payment\n- Reliable shipping and tracking\n- Responsive support when you need it\n\nWe do not overstate claims or hide fees. If you have questions about an order or a product, our team is here to help.\n\n**Get in touch:** Visit our Contact page for email, phone, and address.'
    },
    {
        slug: 'contact',
        title: 'Contact Us',
        metaDescription: 'Get in touch with our team.',
        body: '# Contact information\n\nWe aim to respond to all enquiries within one business day.\n\n- **Email:** support@shop.example.com\n- **Phone:** +1 (555) 123-4567\n- **Hours:** Monday–Friday, 9:00–17:00 (local time)\n\n**Mailing address:**\n123 Commerce Street\nCity, State, ZIP\nCountry\n\nFor order-specific questions, please include your order number. For returns or refunds, see our Shipping & Returns page first.'
    },
    {
        slug: 'faq',
        title: 'Frequently Asked Questions',
        metaDescription: 'Common questions about orders, shipping, and returns.',
        body: '# Frequently asked questions\n\n## Orders\n\n**How do I track my order?**\nAfter your order ships, you will receive an email with a tracking link. You can also view the status under Account → Orders.\n\n**Can I change or cancel my order?**\nContact us as soon as possible. Once an order has been shipped, it cannot be cancelled. Address changes may be possible depending on the carrier.\n\n**Is my payment secure?**\nYes. We use industry-standard encryption and do not store full payment details on our servers.\n\n## Shipping\n\n**How long does shipping take?**\nStandard delivery is 5–7 business days. Express options and estimated delivery dates are shown at checkout.\n\n**Do you ship internationally?**\nCurrently we ship to the regions listed at checkout. If your country is not listed, please contact us.\n\n**What if my package is lost or damaged?**\nReport the issue to us within 14 days of the estimated delivery date. We will work with the carrier to resolve it and, where appropriate, replace or refund.\n\n## Returns\n\n**What is your return policy?**\nUnused, unopened items in original packaging may be returned within 30 days of delivery for a full refund. Some exclusions apply; see Shipping & Returns for details.\n\n**How do I start a return?**\nContact us or use the link in your order confirmation email. We will send return instructions and a label where applicable.\n\n**When will I get my refund?**\nRefunds are processed within 5–7 business days after we receive and inspect the return.'
    },
    {
        slug: 'privacy',
        title: 'Privacy Policy',
        metaDescription: 'How we collect, use, and protect your data.',
        body: '# Privacy policy\n\nLast updated: 2024\n\nThis policy describes how we collect, use, and protect your information when you use our website and services.\n\n## Information we collect\n\nWe collect information you provide directly: name, email address, shipping and billing address, phone number (if given), and order history. We also collect technical data such as IP address and browser type for security and basic analytics.\n\n## How we use it\n\nWe use your information to process orders, send order and shipping updates, respond to enquiries, and improve our site and services. We do not sell your personal data to third parties.\n\n## Payment data\n\nPayment processing is handled by secure third-party providers. We do not store your full card number on our servers.\n\n## Cookies\n\nWe use essential cookies to run the site (e.g. cart, login) and optional analytics cookies to understand how the site is used. You can control non-essential cookies in your browser settings.\n\n## Your rights\n\nYou may request access to, correction of, or deletion of your personal data by contacting us. We will respond within a reasonable time and in line with applicable law.\n\n## Changes\n\nWe may update this policy from time to time. The current version is always on this page. Continued use of the site after changes constitutes acceptance of the updated policy.'
    },
    {
        slug: 'terms',
        title: 'Terms of Service',
        metaDescription: 'Terms governing use of our website and services.',
        body: '# Terms of service\n\nLast updated: 2024\n\nBy using this website and our services, you agree to these terms. Please read them carefully.\n\n## Use of the site\n\nYou must be at least 18 years old (or the age of majority in your jurisdiction) to place an order. You are responsible for providing accurate account and shipping information and for keeping your login details secure.\n\n## Products and pricing\n\nWe strive to display products and prices accurately. We reserve the right to correct errors, update prices, and limit quantities. If a product is mispriced or unavailable, we may cancel the order and notify you.\n\n## Orders and payment\n\nPlacing an order constitutes an offer to buy. We accept the offer when we confirm the order. We may refuse or cancel orders in cases of error, suspected fraud, or violation of these terms.\n\n## Shipping and delivery\n\nDelivery times are estimates. We are not liable for delays caused by carriers or events outside our control. Risk of loss passes to you upon delivery to the carrier.\n\n## Returns\n\nReturns are subject to our Shipping & Returns policy. Refunds are issued in accordance with that policy and applicable law.\n\n## Intellectual property\n\nContent on this site (text, images, logos) is owned by us or our licensors. You may not copy, modify, or use it for commercial purposes without permission.\n\n## Limitation of liability\n\nTo the fullest extent permitted by law, we are not liable for indirect, incidental, or consequential damages arising from your use of the site or our products.\n\n## Changes\n\nWe may update these terms. Continued use after changes constitutes acceptance. For questions, contact us.'
    },
    {
        slug: 'shipping',
        title: 'Shipping & Returns',
        metaDescription: 'Shipping options, delivery times, and return policy.',
        body: '# Shipping & returns\n\n## Shipping\n\n**Rates and delivery**\n- Standard: Delivery in 5–7 business days. $9.99 flat rate; free on orders over $100.\n- Express: Delivery in 2–3 business days. Rate calculated at checkout.\n\nOrders placed before 2:00 p.m. (local time) on a business day typically ship the same day. You will receive a shipping confirmation and tracking number by email.\n\n**Restrictions**\nWe currently ship to the countries and regions listed at checkout. We do not ship to P.O. boxes for some services; if applicable, this will be noted.\n\n## Returns\n\n**Eligibility**\nYou may return most unused items in original packaging within 30 days of delivery for a full refund. Items that are opened, used, or damaged by the customer are not eligible. Certain categories (e.g. perishables, personal care) may be non-returnable; this will be stated on the product page.\n\n**How to return**\n1. Contact us or use the return link in your order confirmation.\n2. We will send return instructions and a prepaid label (where applicable).\n3. Pack the item securely and ship it back.\n4. Once we receive and inspect the item, we will process your refund within 5–7 business days.\n\n**Refunds**\nRefunds are issued to the original payment method. Shipping costs are non-refundable unless the return is due to our error or a defective product.\n\n**Exchanges**\nWe do not offer direct exchanges. Please return the item and place a new order for the desired product.\n\n**Questions?** See our FAQ or contact us.'
    },
];
async function seed() {
    try {
        await prisma.$connect();
        await prisma.orderItem.deleteMany();
        await prisma.returnItem.deleteMany();
        await prisma.return.deleteMany();
        await prisma.review.deleteMany();
        await prisma.wishlist.deleteMany();
        await prisma.address.deleteMany();
        await prisma.order.deleteMany();
        await prisma.product.deleteMany();
        await prisma.category.deleteMany();
        await prisma.content.deleteMany();
        const insertedCategories = await prisma.$transaction(categories.map((c) => prisma.category.create({ data: c })));
        const productsWithCategory = products.map((p, i) => ({
            ...p,
            categoryId: insertedCategories[i % 4].id,
        }));
        await prisma.$transaction(productsWithCategory.map((p) => prisma.product.create({
            data: {
                name: p.name,
                slug: p.slug,
                description: p.description,
                price: p.price,
                compareAtPrice: p.compareAtPrice,
                categoryId: p.categoryId,
                featured: p.featured,
            },
        })));
        await prisma.$transaction(contentPages.map((p) => prisma.content.create({
            data: {
                slug: p.slug,
                title: p.title,
                body: p.body,
                metaDescription: p.metaDescription,
            },
        })));
        // Create admin user if not exists (email: admin@example.com, password: admin123)
        const adminEmail = 'admin@example.com';
        let admin = await prisma.user.findUnique({ where: { email: adminEmail } });
        if (!admin) {
            const hashedPassword = await bcrypt.hash('admin123', 12);
            admin = await prisma.user.create({
                data: {
                    name: 'Admin',
                    email: adminEmail,
                    password: hashedPassword,
                    role: 'admin',
                },
            });
            console.log('Admin user created: admin@example.com / admin123');
        }
        console.log('Seed completed. Categories, products, content pages, and admin user ready.');
        process.exit(0);
    }
    catch (err) {
        console.error(err);
        process.exit(1);
    }
    finally {
        await prisma.$disconnect();
    }
}
seed();
//# sourceMappingURL=seed.js.map