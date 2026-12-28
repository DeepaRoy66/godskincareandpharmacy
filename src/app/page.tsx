import { BrandMarquee } from "@/components/home/brand-marquee";
import { BranchesPreview } from "@/components/home/branches-preview";
import { CategoryGrid } from "@/components/home/category-grid";
import { ConsultationSection } from "@/components/home/consultation-section";
import { FaqSection } from "@/components/home/faq-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { JournalPreview } from "@/components/home/journal-preview";
import { PharmacyDifference } from "@/components/home/pharmacy-difference";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import { branchService, productService } from "@/server/container";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const featuredProducts = productService.list({ featured: true, sort: "featured" });
  const categories = productService.listCategories();
  const branches = branchService.list();
  const branchOptions = branchService.options();

  return (
    <>
      <Hero />
      <BrandMarquee />
      <CategoryGrid categories={categories} />

      <section className="bg-cream/45 py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Pharmacist-approved edit"
            title={
              <>
                The shelf, <span className="italic text-moss">edited by pharmacists.</span>
              </>
            }
            description="Bestsellers, barrier heroes and the sunscreens we reorder again and again — all in stock at your nearest GOD. Prices in NPR."
          />
          <div className="mt-10">
            <FeaturedProducts products={featuredProducts} />
          </div>
        </div>
      </section>

      <PharmacyDifference />
      <BranchesPreview branches={branches} />
      <Services />
      <ConsultationSection branches={branchOptions} />
      <Testimonials />
      <JournalPreview />
      <FaqSection />
    </>
  );
}
