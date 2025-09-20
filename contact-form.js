// Contact Form Handler for Supabase
const SUPABASE_URL = 'https://cqjcgokpbakongeipkzi.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNxamNnb2twYmFrb25nZWlwa3ppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcxNTQyNTgsImV4cCI6MjA3MjczMDI1OH0.4yjN-6AAj2FLRF-BerZ9JWMS9Lf2eUVJ-uWb7PwiyHs';
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.querySelector('#contact form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '🔄 Sending...';
            
            try {
                const formData = {
                    first_name: contactForm.querySelector('input[placeholder="First Name"]').value,
                    last_name: contactForm.querySelector('input[placeholder="Last Name"]').value,
                    email: contactForm.querySelector('input[type="email"]').value,
                    phone: contactForm.querySelector('input[type="tel"]').value,
                    inquiry_type: contactForm.querySelector('select').value,
                    message: contactForm.querySelector('textarea').value,
                    created_at: new Date().toISOString()
                };
                
                // Validate required fields
                if (!formData.first_name || !formData.email || !formData.message) {
                    alert('Please fill in all required fields.');
                    return;
                }
                
                const { data, error } = await supabase
                    .from('contact_submissions')
                    .insert([formData]);
                
                if (error) throw error;
                
                // Success
                alert('Message sent successfully! We\'ll get back to you soon.');
                contactForm.reset();
                
            } catch (err) {
                console.error('Error:', err);
                alert('Error sending message: ' + err.message);
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }
});