import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Pathologies from "@/components/Pathologies";
import SocialProof from "@/components/SocialProof";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <Hero />
        <Pathologies />
        <SocialProof />
        {/*<BookingForm />*/}
      </main>
      <Footer />
    </>
  );
}
