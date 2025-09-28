import React from 'react';

const Footer = () => {
    return (
        <div className='bg-black text-white pt-12'>
            <div className='max-w-[1600px] mx-auto px-4 flex flex-col md:flex-row gap-4'>
                <div className='footer-logo flex-1/12 lg:mr-28'>
                    <h3 className='text-2xl font-bold mb-3'>CS — Ticket System</h3>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
                <div className='flex-1'>
                    <h4 className='text-xl mb-3'>Company</h4>
                    <ul>
                        <li><a href='/about' className='hover:underline'>About Us</a></li>
                        <li><a href='/our-mission' className='hover:underline'>our-mission</a></li>
                        <li><a href='/contact-saled' className='hover:underline'>Contact Saled</a></li>
                    </ul>
                </div>
                <div className='flex-1'>
                    <h4 className='text-xl mb-3'>Services</h4>
                    <ul>
                        <li><a href='/products-services' className='hover:underline'>Products & Services</a></li>
                        <li><a href='/customer-stories' className='hover:underline'>Customer Stories</a></li>
                        <li><a href='/download-apps' className='hover:underline'>Download Apps</a></li>
                    </ul>
                </div>
                <div className='flex-1'>
                    <h4 className='text-xl mb-3'>Information</h4>
                    <ul>
                        <li><a href='/privacy-policy' className='hover:underline'>Privacy Policy</a></li>
                        <li><a href='/terms-conditions' className='hover:underline'>Terms & Conditions</a></li>
                        <li><a href='/join-us' className='hover:underline'>Join Us</a></li>
                    </ul>
                </div>
                <div className='flex-1'>
                    <h4 className='text-xl mb-3'>Social Links</h4>
                    <ul>
                        <li><a href='/' className='hover:underline'>@CS — Ticket System</a></li>
                        <li><a href='/' className='hover:underline'>@CS — Ticket System</a></li>
                        <li><a href='/' className='hover:underline'>@CS — Ticket System</a></li>
                        <li><a href='/' className='hover:underline'>support@cst.com</a></li>
                    </ul>
                </div>
            </div>
            <div className='max-w-[1600px] mx-auto border-t border-gray-600 mt-8 py-4'>
                <p className='text-center'>© 2025 CS — Ticket System. All rights reserved.</p>
            </div>
        </div>
    );
};

export default Footer;